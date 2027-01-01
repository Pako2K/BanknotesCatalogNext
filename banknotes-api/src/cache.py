import threading
from collections.abc import Awaitable, Callable
from typing import Any, cast

from cachetools import TTLCache

from src.config import settings


class DomainCacheManager:
    """Thread-safe, in-memory TTL caches separated by schema volatility."""

    def __init__(self) -> None:
        self._lock = threading.RLock()
        self.lookup: TTLCache[str, Any] = TTLCache(
            maxsize=256, ttl=settings.cache_ttl_lookup
        )
        self.catalog: TTLCache[str, Any] = TTLCache(
            maxsize=4096, ttl=settings.cache_ttl_catalog
        )
        self.collection: TTLCache[str, Any] = TTLCache(
            maxsize=2048, ttl=settings.cache_ttl_collection
        )

    def get(self, namespace: str, key: str) -> Any | None:
        target = getattr(self, namespace)
        with self._lock:
            return target.get(key)

    def set(self, namespace: str, key: str, value: Any) -> None:
        target = getattr(self, namespace)
        with self._lock:
            target[key] = value

    def invalidate_prefix(self, namespace: str, prefix: str) -> None:
        """Clear all keys in a namespace matching a prefix (e.g., 'continents' or 'user:42')."""
        target = getattr(self, namespace)
        with self._lock:
            keys_to_delete = [k for k in target if k.startswith(prefix)]
            for k in keys_to_delete:
                target.pop(k, None)

    def clear_namespace(self, namespace: str) -> None:
        target = getattr(self, namespace)
        with self._lock:
            target.clear()


cache = DomainCacheManager()


async def get_or_load[T](
    namespace: str,
    key: str,
    loader: Callable[[], Awaitable[T]],
) -> T:
    """Return a cached value or load and cache it on a miss."""
    cached = cache.get(namespace, key)
    if cached is not None:
        return cast(T, cached)

    value = await loader()
    cache.set(namespace, key, value)
    return value
