from django.contrib.auth import get_user_model
from django.contrib.auth.backends import ModelBackend
from django.db.models import Q

User = get_user_model()


class PhoneOrUsernameBackend(ModelBackend):
    """Authenticate against either ``username`` or ``phone``.

    Keeps login simple for this market: the same credential field can hold a
    username or a phone number.
    """

    def authenticate(self, request, username=None, password=None, **kwargs):
        if username is None:
            username = kwargs.get("phone")
        if username is None or password is None:
            return None
        try:
            user = User.objects.get(Q(username=username) | Q(phone=username))
        except User.DoesNotExist:
            # Run the default hasher once to reduce timing differences.
            User().set_password(password)
            return None
        except User.MultipleObjectsReturned:
            user = (
                User.objects.filter(Q(username=username) | Q(phone=username))
                .order_by("id")
                .first()
            )
        if user.check_password(password) and self.user_can_authenticate(user):
            return user
        return None
