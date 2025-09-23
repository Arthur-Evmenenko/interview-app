import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';

export interface KeycloakUser {
  sub: string;
  email_verified: boolean;
  name: string;
  preferred_username: string;
  given_name: string;
  family_name: string;
  email: string;
  groups?: string[];
  realm_access?: {
    roles: string[];
  };
  resource_access?: {
    [key: string]: {
      roles: string[];
    };
  };
}

interface KeycloakJwtPayload {
  sub: string;
  email_verified?: boolean;
  name?: string;
  preferred_username?: string;
  given_name?: string;
  family_name?: string;
  email?: string;
  groups?: string[];
  realm_access?: {
    roles: string[];
  };
  resource_access?: {
    [key: string]: {
      roles: string[];
    };
  };
  iss?: string;
  aud?: string | string[];
  exp?: number;
  iat?: number;
}

@Injectable()
export class KeycloakStrategy extends PassportStrategy(Strategy, 'keycloak') {
  private jwksClient: jwksClient.JwksClient;

  constructor() {
    super();

    // Initialize JWKS client to fetch Keycloak's public keys
    const keycloakUrl = process.env.KEYCLOAK_URL || 'http://localhost:8080';
    const realm = process.env.KEYCLOAK_REALM || 'master';

    this.jwksClient = jwksClient({
      jwksUri: `${keycloakUrl}/realms/${realm}/protocol/openid-connect/certs`,
      cache: true,
      cacheMaxEntries: 5,
      cacheMaxAge: 600000, // 10 minutes
    });
  }

  async validate(req: Request): Promise<KeycloakUser> {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('No bearer token provided');
    }

    const token = authHeader.substring(7);

    try {
      // Decode JWT header to get the key ID (kid)
      const decodedHeader = jwt.decode(token, { complete: true });
      if (!decodedHeader || typeof decodedHeader === 'string') {
        throw new UnauthorizedException('Invalid token format');
      }

      const kid = decodedHeader.header.kid;
      if (!kid) {
        throw new UnauthorizedException('Token missing key ID');
      }

      // Get the signing key from JWKS
      const key = await this.getSigningKey(kid);

      // Verify and decode the JWT
      const payload = jwt.verify(token, key, {
        algorithms: ['RS256'],
        issuer: this.getExpectedIssuer(),
      }) as KeycloakJwtPayload;

      console.log('JWT payload:', payload);

      // Convert JWT payload to KeycloakUser format
      const keycloakUser: KeycloakUser = {
        sub: payload.sub,
        email_verified: payload.email_verified || false,
        name: payload.name || '',
        preferred_username: payload.preferred_username || '',
        given_name: payload.given_name || '',
        family_name: payload.family_name || '',
        email: payload.email || '',
        groups: payload.groups || [],
        realm_access: {
          roles: payload.realm_access?.roles || [],
        },
        resource_access: payload.resource_access || {},
      };

      return keycloakUser;
    } catch (error) {
      console.error('JWT validation error:', error);

      if (error instanceof jwt.JsonWebTokenError) {
        throw new UnauthorizedException(`Invalid token: ${error.message}`);
      } else if (error instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedException('Token has expired');
      } else if (error instanceof jwt.NotBeforeError) {
        throw new UnauthorizedException('Token not active yet');
      }

      throw new UnauthorizedException('Token validation failed');
    }
  }

  private async getSigningKey(kid: string): Promise<string> {
    try {
      const key = await this.jwksClient.getSigningKey(kid);
      return key.getPublicKey();
    } catch (error) {
      console.error('Failed to get signing key:', error);
      throw new UnauthorizedException('Unable to verify token signature');
    }
  }

  private getExpectedIssuer(): string {
    const keycloakUrl = process.env.KEYCLOAK_URL || 'http://localhost:8080';
    const realm = process.env.KEYCLOAK_REALM || 'master';
    return `${keycloakUrl}/realms/${realm}`;
  }
}
