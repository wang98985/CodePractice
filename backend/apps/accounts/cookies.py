"""JWT 令牌写入 httpOnly Cookie 的统一入口。

前端不再保存任何令牌，浏览器随请求自动携带；HttpOnly 使 XSS 无法读取令牌。
注意：Secure 属性必须在启用 HTTPS 后通过 JWT_COOKIE_SECURE=true 打开，
HTTP 站点上设置 Secure 会导致浏览器直接丢弃 Cookie。
"""
from django.conf import settings
from rest_framework.response import Response


def _cookie_kwargs(max_age: int) -> dict:
    return {
        "max_age": max_age,
        "path": "/",
        "httponly": True,
        "secure": settings.JWT_COOKIE_SECURE,
        "samesite": settings.JWT_COOKIE_SAMESITE,
    }


def set_auth_cookies(response: Response, access: str, refresh: str = "") -> Response:
    """写入 access / refresh Cookie（refresh 为空时只刷新 access）"""
    access_lifetime = int(settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"].total_seconds())
    response.set_cookie(
        settings.JWT_ACCESS_COOKIE_NAME, access, **_cookie_kwargs(access_lifetime)
    )
    if refresh:
        refresh_lifetime = int(settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds())
        response.set_cookie(
            settings.JWT_REFRESH_COOKIE_NAME, refresh, **_cookie_kwargs(refresh_lifetime)
        )
    return response


def clear_auth_cookies(response: Response) -> Response:
    response.delete_cookie(settings.JWT_ACCESS_COOKIE_NAME, path="/")
    response.delete_cookie(settings.JWT_REFRESH_COOKIE_NAME, path="/")
    return response
