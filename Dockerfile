# Django backend image (Python 3.13, matches the project's runtime).
FROM python:3.13-slim

# Keep Python from writing .pyc files and buffering stdout/stderr so logs
# stream straight to `docker compose logs`.
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install dependencies first so the layer is cached across code changes.
# Pillow ships manylinux wheels for cp313, so no build toolchain is needed.
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

# Copy the project. At runtime compose bind-mounts the repo over this for live
# reload; the baked-in copy keeps the image runnable on its own.
COPY . .

EXPOSE 8000

# Overridden by compose (which also runs migrations first), but a sensible
# default so `docker run` works standalone.
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
