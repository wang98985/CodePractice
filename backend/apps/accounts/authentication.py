"""从 httpOnly Cookie 读取 JWT 的 DRF 认证类。"""
from django.conf import settings
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError


class CookieJWTAuthentication(JWTAuthentication):
    """优先读取 Authorization 请求头，取不到时回退到 Cookie。

    前端已全面改用 Cookie；保留请求头方式便于脚本/调试直接调用 API。
    Cookie 中的令牌无效/过期时不抛异常，按未登录处理（由权限类返回 401）。
    """

    def authenticate(self, request):
        if self.get_header(request) is not None:
            return super().authenticate(request)

        raw_token = request.COOKIES.get(settings.JWT_ACCESS_COOKIE_NAME)
        if not raw_token:
            return None
        try:
            validated_token = self.get_validated_token(raw_token)
        except (InvalidToken, TokenError):
            return None
        return self.get_user(validated_token), validated_token
