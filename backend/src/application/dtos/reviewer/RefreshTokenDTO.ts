export interface RefreshTokenInputDTO {
  refreshToken?: string;
}
export interface RefreshTokenOutputDTO {
  reviewerId: string;
  accessToken: string;
  refreshToken: string;
}
