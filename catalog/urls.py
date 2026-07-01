from rest_framework.routers import DefaultRouter

from .views import ProductViewSet, SeriesViewSet

router = DefaultRouter()
router.register("series", SeriesViewSet, basename="series")
router.register("products", ProductViewSet, basename="product")

urlpatterns = router.urls
