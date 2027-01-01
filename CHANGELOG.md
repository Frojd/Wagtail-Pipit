# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
### Added
- Add a Playwright E2E test suite and full-stack Docker Compose setup to generated projects, opt-in for project CI via cookiecutter and enabled by default in repo CI
### Changed
- Upgrade Next.js and eslint-config-next to 16.5.0 and commit the upgrade reminder block that next dev now writes to the frontend AGENTS.md (@marteinn)
### Fixed
### Removed
### Security
- Fail generated project CI and deploy when uv.lock is out of sync with pyproject.toml by using UV_LOCKED and --locked instead of --frozen (@marteinn)
- Add a 3 day npm min-release-age cooldown to the frontend .npmrc so manual installs skip freshly published package versions (@marteinn)
- Add a 3 day uv exclude-newer cooldown to all pyproject.toml files so manual uv add and uv lock skip freshly published package versions (@marteinn)
- Update filelock to 4.3.2 in the CI tools lock files to fix CVEs found by pip-audit (@marteinn)
- Update cross-spawn to 7.1.2 and ws to 8.23.1 in the frontend lock file to fix a critical and a high npm audit finding (@marteinn)

## [11.0.0] - 2026-11-11
### Added
- Add Claude worktree hooks with an optional isolated Nix stack per worktree (@marteinn)
- Add dependabot.yml with a 7 day cooldown to generated projects (@marteinn)
- Add ESLint flat config and lint scripts to the frontend (@marteinn)
- Add AGENTS.md and CLAUDE.md to the frontend (@marteinn)
- Add @testing-library/dom and vite as explicit devDependencies (@marteinn)
- Add a csrf_token api endpoint that postRequest uses automatically (@marteinn)
- Add Sentry instrumentation files and app/global-error.tsx so server, browser and render errors reach Sentry (@marteinn)
- Add the Wagtail Checks panel and SEO meta tags to previews (@marteinn)
- Add nginx examples and a guide for serving non HTML paths such as feeds from Django (@marteinn)
- Add typecheck, cli tests and a frontend scaffolder check to repo CI (@rinti)

### Changed
- Convert the frontend to TypeScript, typechecked with TypeScript 7 by npm run typecheck instead of next build (@rinti)
- Port the scaffolding cli to TypeScript with name validation and automatic container registration (@marteinn)
- Use CSF3 stories and asserting tests in scaffold templates (@marteinn)
- Enable strict mypy with full type annotations in the backend (@marteinn)
- Upgrade Wagtail to 8.1, redirects are now only auto created for live pages (@marteinn)
- Upgrade Django to 6.1.3 and move email configuration to MAILERS (@marteinn)
- Upgrade Next.js to 16.4.5, fixing a critical RCE in next/og ImageResponse (@marteinn)
- Upgrade React to 19.3.1 (@marteinn)
- Upgrade @sentry/nextjs to 11.10.0 and keep the restrictive v10 data collection defaults (@rinti, @marteinn)
- Upgrade Node to 24.22.2 LTS, pinned in .nvmrc for all CI workflows (@marteinn)
- Upgrade Storybook to 10.6.5 (@marteinn)
- Upgrade @testing-library/jest-dom to 7.0.1 (@marteinn)
- Upgrade gunicorn to 26.2.0 and gevent to 26.9.0 (@rinti, @marteinn)
- Upgrade mypy to 2.4.1, django-stubs to 6.1.2 and djangorestframework-stubs to 3.18.2 (@rinti, @marteinn)
- Upgrade ruff to 0.17.3 and adopt its expanded default rule set (@marteinn)
- Upgrade zizmor to 1.30.1 and pip-audit to 2.10.1 (@marteinn)
- Upgrade GitHub Actions checkout to 7.0.1, cache to 6.1.0, setup-uv to 10.3.3, setup-node to 7.1.0, upload-artifact to 7.0.2 and download-artifact to 8.0.2 (@marteinn)
- Pin GitHub Actions runners to ubuntu-26.04 and the nginx image to 1.31 (@marteinn)
- Use psycopg with the binary extra (@marteinn)
- Move the i18n config to i18n/config.js (@marteinn)
- Render GTM with next/script (@marteinn)
- Use uvx cookiecutter 2.7.1 in the README install instructions (@marteinn)

### Fixed
- Fix npm run new crashing on missing fs-extra and commander (@marteinn)
- Fix the Wagtail userbar on the headless frontend and in previews (@ottoreimers, @marteinn)
- Fix SEO meta tags not rendering on pages (@marteinn)
- Fix SSG only pre-rendering the first 20 pages (@marteinn)
- Fix the 404 page rendering nothing when the api fails (@marteinn)
- Fix null items in api response arrays becoming empty objects (@marteinn)
- Fix server side api requests sending a null cookie header (@rinti)
- Fix i18next ignoring the configured languages by renaming the option to supportedLngs (@marteinn)
- Fix password protected pages missing metadata and GTM after unlocking (@marteinn)
- Fix App Router draft route path, nested catch all urls, server rendered not-found, html lang and duplicate page fetches (@marteinn)
- Fix the frontend Docker build ignoring .npmrc (@marteinn)
- Fix new_page generating unused noqa directives, unsorted imports and an unrendered file_name (@marteinn)
- Fix generated project CI by formatting backend code with ruff and running lint and prettier checks (@marteinn)
- Replace deprecated sentry_sdk configure_scope (@marteinn)
- Correct Python and Node version requirements in READMEs and docs (@marteinn)
- Update psycopg to 3.3.7, sentry-sdk to 2.73.0, python-dotenv to 1.2.4 and pytest to 9.2.0 (@rinti, @marteinn)
- Update pytest-django to 4.14.0, wagtail-factories to 4.5.0, wagtail-headless-preview to 0.9.0 and coverage to 7.17.1 (@rinti, @marteinn)
- Update i18next to 26.7.2 and react-i18next to 17.1.13 (@marteinn)
- Update jest and jest-environment-jsdom to 30.5.2 (@marteinn)
- Update prettier to 3.9.10 and @testing-library/user-event to 14.6.8 (@marteinn)

### Removed
- Remove the Next.js Pages Router and experimental_use_app_router, projects always use the App Router, see docs/migrating-from-pages-router.md (@marteinn)
- Remove the static site generation and customResponse guides (@marteinn)
- Drop PostGIS and GDAL, the db now uses the multi-arch postgres image and runs natively on Apple Silicon (@marteinn)
- Remove unused next-i18next, prop-types, @swc/jest and cross-env packages (@marteinn)
- Remove unused utils/Http fetch helpers, containers/index.js and .swcrc (@marteinn)
- Remove csrf_token from the password protected page response (@marteinn)
- Remove the Inter Google font from the App Router layout (@marteinn)
- Remove productionBrowserSourceMaps and inert Storybook babel settings (@marteinn)
- Remove CLAUDE.local.md from generated projects (@marteinn)

### Security
- Fix the password protected page endpoint returning any page by id (@marteinn)
- Validate the preview token in the App Router draft route (@marteinn)
- Validate the GTM id in site settings (@marteinn)
- Update uv to 0.13.5 and require at least 0.13.4 to fix GHSA-hq85-5cpj-mr62 (@marteinn)
- Install uv on servers from a checksum verified release (@marteinn)
- Install CI and deploy tools from hash pinned uv lock files and run pip-audit on them (@marteinn)
- Refuse source builds with uv no-build and drop build tools from the Docker builder (@marteinn)
- Harden GitHub Actions with persist-credentials false and a self-repository pinned deploy workflow (@marteinn)
- Update pillow to 13.0.0, pillow-heif to 1.8.1, pygments to 2.21.0, soupsieve to 4.0 and sqlparse to 0.6.1 to fix pip-audit advisories (@marteinn)
- Update brace-expansion and zod to fix high npm audit findings (@marteinn)
- Fix GHSA-fxqj-rqcc-2cmp by letting Next.js resolve postcss 8.5.23 and removing the postcss override (@marteinn)
- Remove the unused Pebble binary from the Ubuntu 26.04 base image to fix HIGH CVE findings (@rinti)
- Pin the Python Docker image to a dated Ubuntu archive snapshot to fix CVE-2026-109518 (@marteinn)

## [10.1.0] - 2026-06-09
### Added
- Add Trivy vulnerability scan step in repo CI to detect CVE:s in docker image (@marteinn)
- Add Trivy uv packages scan step in repo CI to detect CVE:s in Python dependencies (@marteinn)
- Improve npm install security and consistency by adding .npmrc (@marteinn)
- Add zizmor GitHub Actions security audit to repo CI and boilerplate CI (@marteinn)
- Add pip-audit and npm audit dependency scanning to repo CI and boilerplate CI (@marteinn)

### Changed
- Upgrade Wagtail to 7.4.1 (@marteinn)
- Upgrade Next.js to 16.2.7 (@marteinn)
- Upgrade Python to 3.14 (@marteinn)
- Upgrade base Docker image to Ubuntu 26.04 (@marteinn)
- Upgrade and SHA-pin GitHub Actions in boilerplate CI/deploy workflows (@marteinn)

### Fixed
- Update Django to 6.0.6 (@marteinn)
- Disable Dependabot scanning of Company-Project/ directory (@marteinn)
- Fix docker-entrypoint.sh wildcard case using unquoted exec causing word-splitting on arguments with spaces (@marteinn)
- Create virtualenv without pip since uv handles all package installation (@marteinn)
- Fix Dependabot parse error by redirecting it to Company-Project (@marteinn)
- Improve CI workflow security by upgrading and using SHA-pinned github actions (@marteinn)
- Update jest to 30.4.2 and jest-environment-jsdom to 30.4.1 (@marteinn)
- Update pytest to 9.0.3 (@marteinn)
- Update requests to 2.34.2 (@marteinn)
- Update Storybook to 10.4.2 (@marteinn)
- Update i18next to 26.3.1 (@marteinn)
- Update i18next-fs-backend to 2.6.6 (@marteinn)
- Update @testing-library/react to 16.3.2 (@marteinn)
- Update next-i18next to 16.0.7 and add react-i18next 17.0.8 as explicit dependency (next-i18next v16 moved react-i18next to a peer dependency) (@marteinn)
- Update react and react-dom to 19.2.7 (@marteinn)
- Update eslint to 9.39.4 (@marteinn)
- Update prettier to 3.8.3 (@marteinn)
- Rename CI security job to security-sca for clarity (@marteinn)
- Fix zizmor security audit findings in CI workflows (@marteinn)

### Security
- Update Pillow to 12.2.0 to fix CVE-2026-42309 (@marteinn)
- Update urllib3 to 2.7.0 to fix CVE-2026-44432 (@marteinn)
- Update idna to 3.18 to fix CVE-2026-45409 (@marteinn)
- Update Wagtail to 7.3.2 to fix CVE-2026-44200 (@marteinn)
- Update @sentry/nextjs to 10.56.0 and jest-junit to 17.0.0 to fix CVE-2026-41907 (@marteinn)
- Update terser-webpack-plugin to 5.6.1 to fix CVE-2026-34043 (@marteinn)
- Suppress CVE-2026-42504 in Trivy scans (Go stdlib in Ubuntu system binary not used by app) (@marteinn)
- Force postcss >=8.5.10 via npm overrides to partially fix CVE-2026-41305 (@marteinn)

## [10.0.1] - 2026-03-03
### Fixed
- Fix uv.lock project name mismatch causing frozen sync failures (@marteinn)
- Update Wagtail to 7.3.1 (@marteinn)
- Update Django to 6.0.3 (@marteinn)
- Update psycopg to 3.3.3 (@marteinn)
- Update python-dotenv to 1.2.2 (@marteinn)
- Update sentry_sdk to 2.54.0 (@marteinn)
- Update whitenoise to 6.12.0 (@marteinn)
- Update @storybook/nextjs-vite to 10.2.14 (@marteinn)

## [10.0.0] - 2026-03-02
### Added
- Add Docker HEALTHCHECK that pings /wt/health-check/ endpoint (@marteinn)

### Changed
- Upgrade Django to 6.0 (@marteinn)
- Upgrade Wagtail to 7.3 (@marteinn)
- Replace pip with uv and uv.lock (@marteinn)
- Rename local environment to dev to follow python standard (@marteinn)
- Recommend npm ci instead of npm i when installing packages (@marteinn)
- Return JSON response from health check endpoint (@marteinn)
- Migrate CI for project from Circle CI to Github Actions (@marteinn)

### Fixed
- Update gunicorn to 25.1.0
- Update psycopg to 3.3.2
- Update sentry_sdk to 2.53.0
- Update pytest to 9.0.2
- Update pytest-django to 4.12.0
- Update wagtail-factories to 4.4.0
- Update mypy to 1.19.1
- Update Next.js to 16.1.6
- Update React to 19.2.4
- Update Storybook to 10.2.9
- Update @sentry/nextjs to 10.39.0
- Add allowedDevOrigins to Next.js config

### Removed
- Remove uWSGI support in favour of Gunicorn

## [9.4.0] - 2025-11-30
### Changed
- Upgrade Python to 3.12 (@marteinn)
- Upgrade Wagtail to 7.2 (@marteinn)
- Upgrade Next.js to 16 (@marteinn)
- Upgrade docker image to use Ubuntu 24.04 (@marteinn)
- Upgrade Django to 5.2.8 (@marteinn)
- Upgrade Storybook to 10.1 (@marteinn)
- Upgrade React to 19.2 (@marteinn)
- Replace outdated husky hook with direct prettier formatting (@marteinn)
- Improve preview security by validating token before storing in preview state (@marteinn)
- Make sure trigger_error can only be requested by authenticated users (@marteinn)

### Fixed
- Update gevent to 25.9.1 (@marteinn)
- Update psycopg to 3.2.13 (@marteinn)
- Update python-dotenv to 1.2.1 (@marteinn)
- Update sentry_sdk to 2.46.0 (@marteinn)
- Update whitenoise to 6.11.0 (@marteinn)
- Update wagtail-factories to 4.3.0 (@marteinn)
- Update pytest to 9.0.1 (@marteinn)
- Update mypy to 1.18.2 (@marteinn)
- Update djangorestframework-stubs to 3.16.5 (@marteinn)
- Update django-stubs to 5.2.7 (@marteinn)
- Improve error message when having missing page serializer (@marteinn)
- Improve typings in context_processor (@marteinn)
- Update @sentry/nextjs to 10.27.0 (@marteinn)
- Update i18next to 25.6.3 (@marteinn)
- Upgrade jest to 30.2.0 (@marteinn)
- Upgrade jest-environment-jsdom to 30.2.0 (@marteinn)
- Upgrade cross-env to 10.1.0 (@marteinn)
- Bump year in license (@marteinn)
- Fix invalid error response in app router api/draft/route (@marteinn)
- Prevent crash if seo.seoMetaRobots is undefined in generateMetadata (@marteinn)
- Drop unreachable code in app getPreviewPageData (@marteinn)
- Drop redundant use client in app clientcomponent (@marteinn)
- Fix contradicting prop types in react components (@marteinn)
- Improve error reporting when CatchAllPage lacks mapping (@marteinn)
- Use arm64 compatible database container (@marteinn)
- Add missing propTypes to BasePage (@marteinn)

### Removed
- Drop SECURE_BROWSER_XSS_FILTER as the setting is removed in Django (@marteinn)

## [9.3.0] - 2025-09-03
### Changed
- Update Wagtail to 7.1.1 (@rinti, @marteinn)
- Update Django to 5.2.6 (@rinti, @marteinn)
- Update Storybook to v9 and simplify addon configuration (@rinti)
- Update React to 19.1.1, Sentry to 10.8.0, i18next to 25.3.2 (@rinti)
- Upgrade Node to 22 (@marteinn)

### Fixed
- Update Sentry to 10.8.0 (@rinti)
- Update i18next to 25.3.2 (@rinti)
- Update jest to 30.0.4 (@rinti)
- Update eslint to 9.34.0 (@rinti, @marteinn)
- Update prettier to 3.6.2 (@rinti, @marteinn)
- Update gevent to 25.8.2 (@rinti, @marteinn)
- Update psycopg to 3.2.9 (@rinti)
- Update python-dotenv to 1.1.1 (@rinti)
- Update sentry-sdk to 2.35.2 (@rinti, @marteinn)
- Update wagtail-meta-preview to 4.2.1 (@rinti)
- Update test dependencies: pytest to 8.4.1, pytest-django to 4.11.1 (@rinti)
- Upgrade postgres version to 16 (@rinti)
- Drop redundant inheritance from ReactViewMixin (@marteinn)
- Add .claude to gitignore (@marteinn)

## [9.2.0] - 2025-02-08
### Changed
- Upgrade Wagtail to 6.4 (@marteinn)
- Upgrade Next.js to 5.1.6 (@marteinn)
- Upgrade postgres version to 13 (@marteinn)
- Upgrade Django to 5.1.6 (@marteinn)
- Upgrade React to 19 (@marteinn)

### Fixed
- Use docker compose v2 in github action test runner (@qgrp-m-kondratenko)
- Make Next.js app router compatible with Next.js 5.1 (@marteinn)
- Fix issue where metadata was not being sent to frontend correctly (@rinti)
- Fix 'the input device is not a TTY' error in pre-push githook (@mikaelengstrom)
- Make sure host query arg are supported when loading redirects from api (@marteinn)
- Replace deprecated ruff lint options
- Replace docker-compose cli command with docker-compose
- Add missing tests for external view api
- Fix issue where host query arg where not supported in external view api
- Drop unused version from docker-compose github ci runner config (@marteinn)
- Fix broken DjangoModelFactory import (@marteinn)
- Bump mypy to 1.11.2
- Bump pytest-django to 4.9.0
- Bump django-stubs to 5.1.2
- Bump gunicorn to 23.0.0
- Bump sentry_sdk to 2.20.0
- Bump pytest to 8.3.2
- Bump whitenoise to 6.9.0
- Bump pytest to 8.3.4
- Bump mypy to 1.14.1
- Bump gevent to 24.11.1
- Bump djangorestframework-stubs to 3.15.2
- Bump @sentry/nextjs to 8.54.0
- Bump i18next to 24.2.2
- Bump next-i18next 15.4.2
- Bump storybook to 8.5
- Bump eslint to 9.20
- Bump django-stubs to 5.1.3

### Removed
- Drop react-test-renderer

## [9.1.1] - 2024-07-24
### Changed
- Upgrade storybook to 8.2.5

### Fixed
- Upgrade Next.js to 14.2.5
- Upgrade Django to 5.0.7
- Upgrade wagtail to 6.1.3
- Upgrade whitenoise to 6.7.0
- Upgrade pytest to 8.3.1
- Upgrade wagtail-factories to 4.2.1
- Replace deprecated ruff <path> with ruff check <path>
- Upgrade django-stubs to 5.0.2
- Upgrade mypy to 1.11.0
- Upgrade djangorestframework-stubs to 3.15.0
- Upgrade psycopg to 3.2.1
- Upgrade sentry_sdk to 2.10.0
- Upgrade prettier to 3.3.3
- Upgrade husky to 9.1.1
- Upgrade i18next to 23.12.2
- Upgrade next-i18next to 15.3.0
- Upgrade eslint-config-next to 14.2.5
- Upgrade sentry/nextjs to 8.19.0
- Fix storybook crash in HomePage when seo robots are undefined
- Upgrade testing-library/jest-dom to 6.4.8
- Upgrade testing-library/react to 16.0.0

## [9.1.0] - 2024-06-02
### Changed
- Upgrade Wagtail to 6.1.2
- Upgrade Next.js to 14.2.3
- Use pascal case file name when generating file in new_page command
- Drop possible Page suffix from name argument in new_page
- Clarify db collation on provisioning (@DBonbon)

### Fixed
- Fix issue with canonical link not properly exposed with fallback (@marteinn)
- Default port to 443 to avoid broken site resolve from API (@rinti)
- Ignore venv dirs named .venv
- Make utils.env look for envfiles in ./src folder (@mikaelengstrom)
- Upgrade django to 5.0.6
- Upgrade pytest to 8.2.0
- Upgrade wagtail-meta-preview to 4.1.0
- Upgrade psycopg to 3.1.18
- Upgrade gunicorn to 22.0.0
- Upgrade mypy to 1.10.0
- Upgrade gevent to 24.2.1
- Upgrade sentry_sdk to 2.3.1
- Upgrade husky to 9.0.11
- Upgrade prettier to 3.3.0
- Upgrade @swc/jes to 0.2.36
- Upgrade react to 18.3.1
- Upgrade i18next to 23.11.5
- Upgrade sentry for js to 8.7.0
- Upgrade wagtail_headless_preview to 0.8.0

### Removed
- Drop deprecated version key from docker-compose

## [9.0.0-beta] - 2024-02-04

### Added
- Add experimental app router support (@marteinn)
- Add production ready python docker image with gunicorn (@mikaelengstrom)
- Add container for Next.js frontend (@mikaelengstrom)

### Changed
- Return seo robots as struct to prepare for Next.js metadata api (@marteinn)
- Pass host as query param as Next.js will drop header in app router (@marteinn)
- Change nginx docker image from alpine to latest to avoid permisson issues (@mikaelengstrom)
- Move env utils from pipit.env_utils to namespace utils.env (@mikaelengstrom @marteinn)
- Move if_exists_load_env to env.utils (@mikaelengstrom @marteinn)
- Load .env file in wsgi.oy (@mikaelengstrom)
- Use whitenoise when serving static assets on stage/prod (@mikaelengstrom @marteinn)
- Add pytest as a direct dependency (@marteinn)
- Run next.js in standalone mode (@mikaelengstrom @marteinn)

### Fixed
- Upgrade storybook to 7.6.10
- Upgrade prettier to 3.2.4
- Upgrade pretty-quick to 4.0.0
- Upgrade eslint and related packages
- Upgrade i18next and related packages
- Upgrade husky to 9.0.6
- Upgrade @sentry/nextjs to 7.98.0
- Upgrade @testing-library and related packages
- Upgrade @swc/jest to 0.2.31
- Upgrade pytest-django to 4.8.0
- Update actions/setup-python to v5 in CI runner
- Upgrade psycopg to 3.1.17

### Removed
- Drop classnames dependecy as its not used in the boilerplate (@marteinn)
- Drop @storybook/react dependecy as it's already included by @storybook/nextjs (@marteinn)
- Drop react-i18next as it's already included by next-i18next (@marteinn)
- Drop react-i18next as it's already included by next-i18next (@marteinn)
- Drop unused css-loader and style-loader (@marteinn)
- Drop @swc/core dependecy as it's already included in Next.js (@marteinn)
- Drop unused @types/react (@marteinn)

## [8.15.0] - 2024-01-25

### Added
- Upgrade Django to 5.0.1 (@marteinn)
- Upgrade Next.js to 14.1 (@marteinn)
- Add health check url for watchdogs/containerided applications (@mikaelengstrom)

### Changed
- Upgrade python to 3.11 (@marteinn)
- Re-enable accessibility checker in Wagtail userbar (@marteinn)
- Make mypy a direct dependency (@marteinn)

### Fixed
- Apply black and isort formatting (@marteinn)
- Fix issue with broken login protected pages on local environment (@marteinn)
- Use offical wagtail 5.2
- Upgrade sentry_sdk to 1.34.0
- Upgrade Wagtail to 5.2.2
- Upgrade wagtail-meta-preview to 4.0.0
- Upgrade sentry_sdk to 1.39.2
- Upgrade djangorestframework-stubs to 3.14.5
- Upgrade psycopg to 3.1.16
- Upgrade django-stubs to 4.2.7
- Upgrade pytest-django to 4.7.0
- Upgrade python-dotenv to 1.0.1

## [8.14.0] - 2023-10-30
### Added
- Add Next.js 14.0 support (@marteinn)

### Changed
- Change docker db-name to app to solve ansible issues (@mikaelengstrom)
- Upgrade to Node 20.9 (@marteinn)

### Fixed
- Fix issue with custom serializer not being applied (@saraojelind, @marteinn)
- Rename test in page test template so it drops wording react_representation (@marteinn)
- Upgrade github actions (@marteinn)
- Upgrade storybook to 7.5.2
- Upgrade sentry/nextjs to 7.76.0
- Upgrade eslint-config-next to 14.0.0

### Removed
- Drop `npm run export` as "next export" has been replaced with nextconfig export (@marteinn)

## [8.13.0] - 2023-10-24
### Added
- Add wt/sentry-debug/ endpoint for verifying Sentry integration (@mikaelengstrom)
- Add Sentry sample rate (@mikaelengstrom)

### Fixed
- Upgrade Sentry SDK and use django extra (@mikaelengstrom)
- Improve Sentry Next.js integration (@mikaelengstrom)
- Upgrade Wagtail to 5.2 (@marteinn)
- Upgrade Next.js to 13.5.6 (@marteinn)
- Upgrade psycopg to 3.1.12
- Upgrade Django to 4.2.6
- Upgrade wagtail_headless_preview to 0.7.0
- Upgrade django-stubs to 4.2.6 and remove unused ignores (@marteinn)
- Upgrade djangorestframework-stubs to 3.14.4
- Upgrade @swc/core to 1.3.95
- Upgrade @types/react to 18.2.31
- Upgrade @sentry/nextjs to 7.75.0
- Upgrade eslint to 8.52.0
- Upgrade eslint-config-next to 13.5.6
- Upgrade testing-library/jest-dom to 6.1.4
- Upgrade i18next to 23.6.0
- Upgrade next-i18next to 14.0.0
- Upgrade storybook to 7.5.1

## [8.12.3] - 2023-08-22

### Fixed
- Fix bug preventing request.is_preview from being set (@marteinn)
- Hide wagtail userbar when in preview panel (@marteinn)
- Make sure in_preview_panel is set (@marteinn)
- Drop non running get_preview_url override from base page (@marteinn)

### Removed
- Remove deprecated wagtail.contrib.modeladmin app from INSTALLED_APPS (@marteinn)


## [8.12.2] - 2023-08-16

### Changed
- Replace psycopg2 with psycopg3

### Fixed
- Upgrade wagtail to 5.1.1
- Upgrade Django to 4.2.4
- Upgrade sentry_sdk to 1.29.2
- Upgrade django-stubs to 4.2.3
- Upgrade Next.js to 13.4.16
- Upgrade @sentry/nextjs to 7.64.0
- Upgrade storybook to 7.3.1
- Upgrade @swc/core to 1.3.77
- Upgrade @swc/jest 0.2.29
- Upgrade jest 29.6.2
- Upgrade @testing-library/jest-dom 6.0.0
- Upgrade @types/react to 18.2.20
- Upgrade i18next to 23.4.4
- Upgrade react-i18nex to 13.1.2
- Upgrade eslint to 8.47.0
- Upgradw eslint-config-next to 13.4.16
- Upgrade prettier to 3.0.2
- Upgrade eslint-config-prettier to 9.0.0

## [8.12.1] - 2023-06-28

### Fixed
- Upgrade Wagtail to 5.0.2
- Upgrade sentry-sdk to 1.26.0
- Upgrade django-stubs to 4.2.2
- Upgrade djangorestframework-stubs to 3.14.2
- Upgrade Next.js to 13.4.7
- Upgrade @swc/core to 1.3.66
- Upgrade @sentry/nextjs to 7.56.0
- Upgrade @types/react to 18.2.14
- Upgrade eslint-config-next 13.4.7
- Upgrade react-i18next to 13.0.1
- Upgrade @storybook/addon-actions to 7.0.24
- Upgrade @storybook/addon-viewport to 7.0.24
- Upgrade @storybook/addons to 7.0.24


## [8.12.0] - 2023-06-17

### Added
- Add i18-next translation demo in Hero (@marteinn)

### Fixed
- Solve missing netcat installation candidate in docker (@marteinn)
- Update copy on meta fields (@marteinn)
- Clarify Node 18 dependency (@saraojelind)
- Fix issue with broken npm run storbyook command (@marteinn)
- Use ansistrano_deploy_to instead of /mnt/persist/www/{project_slug} in deploy (@saraojelind)
- Include project slug in CI key email signature (@marteinn)
- Use https in provisioned sitemap url (@marteinn)
- Use https when making Next.js backend calls to Wagtail on stage/prod (@marteinn)
- Fix issue with Next.js not running correct port on stage/prod (@marteinn)
- Upgrade wagtail-meta-preview to 3.0.0
- Upgrade wagtail_headless_preview to 0.6.0
- Upgrade sentry_sdk to 1.25.1
- Upgrade storybook and related packages to 7.0.22
- Upgrade @sentry/nextjs to 7.55.2
- Upgrade @swc/core to 1.3.64
- Upgrade @types/react to 18.2.12
- Upgrade next.js to 13.4.6
- Upgrade eslint to 8.43.0
- Upgrade eslint-config-next to 13.4.6
- Upgrade i18next to 23.1.0
- Upgrade next-i18next to 14.0.0
- Upgrade react-i18next to 13.0.0

### Removed
- Drop unused AWS variables from env provisioning
- Drop unused APP_LOG_DIR variable from provisioning

## [8.11.1] - 2023-06-06

## Fixed
- Make sure slug uses proper widget (@ludwi)
- Upgrade wagtail-meta-preview to 2.0.1
- Upgrade django to 4.2.2
- Upgrade wagtail to 5.0.1
- Upgrade sentry_sdk to 1.25.0
- Upgrade django-stubs to 4.2.1
- Upgrade djangorestframework-stubs to 3.14.1
- Upgrade storybook and related packages to 7.0.18
- Upgrade eslint to 8.42.0
- Upgrade eslint-config-next to 13.4.4
- Upgrade @sentry/nextjs to 7.54.0
- Upgrade next.js to 13.4.4
- Upgrade next-i18next to 13.3.0
- Upgrade css-loader to 6.8.1
- Upgrade @types/react to 18.2.8
- Upgrade @swc/core to 1.3.62

## [8.11.0] - 2023-05-19

### Added
- Add Wagtail 5.0 support (@marteinn)
- Add Django 4.2 support (@marteinn)

### Changed
- Make paths/imports better reflect scaffolder in Working with Wagtails routable pages (@DBonbon )
- Upgrade next to 13.4.3 (@marteinn)
- Upgrade storybook to v7 (@marteinn)

### Fixed
- Replace deprecated STATICFILES_STORAGE setting with STORAGES (@marteinn)
- Only set Next.js preview cookies on /preview
- Fix issue with geodjango deps not being properly installed on CI (@ludwi)
- Drop deprecated postgresql_user priv in favor of postgresql_user in provision
- Activate postgis postgresql extension in provision
- Add sv_SE.utf8 collate when creating database in provision
- Upgrade psycopg2 to 2.9.6
- Upgrade sentry_sdk to 1.23.1
- Upgrade djangorestframework-stubs to 3.14.0
- Upgrade prettier to 2.8.8
- Upgrade @sentry/nextjs to 7.51.1
- Upgrade @swc/core to 1.3.59
- Upgrade eslint to 8.40.0
- Upgrade css-loader to 6.7.4
- Upgrade style-loader to 3.3.3
- Upgrade @swc/jest to 0.2.26
- Upgrade eslint-config-prettier to 8.8.0
- Upgrade jest-junit to 16.0.0
- Upgrade i18next to 22.5.0
- Upgrade react-i18next to 12.3.1
- Upgrade @types/react to 18.2.6

### Removed
- Drop automatic SVG to component, instead use inline components (@marteinn)

## [8.10.0] - 2023-03-11

### Added
- Add Wagtail 4.2 support (@marteinn)

### Changed
- Upgrade next to 13.2.4 (@marteinn)

### Fixed
- Make sure .env.local are not used in docker (@rinti)
- Upgrade python-dotenv to 1.0.0
- Upgrade sentry_sdk to 1.16.0
- Upgrade django to 4.1.7
- Upgrade djangorestframework-stubs to 1.9.0
- Upgrade djangp-stubs to 1.15.0
- Upgrade djangorestframework-stubs to 1.9.1
- Upgrade @swc/core to 1.3.39
- Upgrade @sentry/nextjs to 7.42.0
- Upgrade eslint to 8.36.0
- Upgrade prettier to 2.8.4
- Upgrade @types/react to 18.0.28
- Upgrade storybook to 6.5.16
- Upgrade storybook-addon-next to 1.7.3
- Upgrade eslint-config-prettier to 8.7.0
- Upgrade i18next
- Upgrade eslint-config-next to 13.2.4
- Upgrade frontend testing libraries

### Removed
- Drop AWS S3 storage (@marteinn)

## [8.9.2] - 2023-02-16

### Fixed
- Fix issue with cluster mode and memory in pm2 (@mikaelengstrom)
- Upgrade circleci slack orb

## [8.9.1] - 2023-01-31

### Added
- Add playbook for generating deploy keys for environments (@marteinn)
- Add docker-entrypoint command for running coverage (@marteinn)
- Add pyproject.toml config (@marteinn)
- Add ruff linter (@marteinn)

### Changed
- Upgrade Next.js to 13.1 (@marteinn)
- Move env var retrival to pipit.env_utils (@marteinn)
- Make get_env default str type (@marteinn)

### Fixed
- Fix issue with missing ignores in prettier template conf
- Run ruff linting in project CI
- Reset and rebuild migrations for customdocument, customimage and main (@marteinn)
- Upgrade next-i18next to 13.0.1
- Upgrade prettier to 2.8.2
- Upgrade django-stubs to 1.14.0
- Upgrade djangorestframework-stubs to 1.8.0
- Upgrade python-dotenv to 0.21.1

### Removed

## [8.9.0] - 2023-01-06

### Added
- Add troubleshooting section to provisioning docs (@marteinn)
- Add next-i18next for translations (@rinti)

### Changed
- Upgrade Django to 4.1 (@rinti)
- Upgrade Wagtail to 4.1 (@rinti)
- Upgrade Next.js to 13 (@rinti)
- Remove enzyme in favour of testing-library (@rinti)
- Add missing wagtail.search app (@itekhi)
- Assume systemd calls in deploy requires root user (@marteinn)
- Upgrade storybook to 6.5 (@rinti)
- Change css class naming convention from style to s (@rinti)
- Use .Root as base name for component styling (@rinti)
- Upgrade Python to 3.10 (@marteinn)
- Replace BaseSetting with BaseSiteSetting for SiteSetting (@marteinn)

### Fixed
- Drop unused REACT_HOST env var from provisioning django .env (@marteinn)
- Fix issue with provisioned nginx beeing copied instead of generated (@marteinn)
- Add missing semicolon to nginx provision conf (@marteinn)
- Fix invalid output in pm2_application_count for nginx in provision (@marteinn)
- Fix typo in cms path ignore in robots.txt (@marteinn)
- Exclude django media dir from being synced in deployment
- Pin meta preview (@rinti)
- Upgrade wagtail_headless_preview to 0.4.0 (@rinti)
- Fix linting errors in cli (@rinti)
- Generate WAGTAILADMIN_BASE_URL variable (@marteinn)
- Fix wrong port for https in project readme (@marteinn)
- Ignore storybook static and public dir for prettier (@marteinn)
- Upgrade @types/react, css-loader, eslint, husky and prettier
- Upgrade swc to 1.3.25
- Upgrade sentry/nextjs to 7.29.0
- Upgrade jest-junit to 15.0.0
- Upgrade psycopg2 to 2.9.5
- Upgrade python-dotenv to 0.21.0
- Upgrade wagtail_headless_preview to 0.5.0
- Upgrade wagtail-factories to 4.0.0
- Upgrade sentry-sdk to 1.12.1
- Replace deprecated jsxBracketSameLine with bracketSameLine in prettier (@marteinn)

### Removed
- Remove deprecated fontawesome (@rinti)
- Remove storybook next-preset (@rinti)
- Drop support for class based components in frontend cli (@rinti)

## [8.8.0] - 2022-06-01

### Changed
- Upgrade to Wagtail 3 (@marteinn)
- Clarify SLACK_DEFAULT_CHANNEL value when setting up circle ci integration with slack (@marteinn)
- Add mypy linting for django-rest-framework parts (@marteinn)

## Fixed
- Improve page not found test by using proper json to detect component name (@marteinn)
- Cleanup unused imports and variable declarations (@marteinn)
- Run `manage.py new_page` on CI (@marteinn)
- Update django-stubs to 1.11.0
- Update sentry_sdk to 1.5.12
- Update @babel/core to 7.17.10
- Update @swc/core to 1.2.196
- Update @swc/jest to 0.2.21
- Update i18next to 21.8.5
- Update @sentry/nextjs to 7.0.0
- Update @testing-library/user-event to 14.2.0
- Update husky to 8.0.1

## [8.7.0] - 2022-05-07
### Added
- Add custom 502 page to Nginx (Andreas Bernacca)

### Changed
- Default to always creating function components (Andreas Bernacca)
- Change from links to depends_on to fix error with missing python host in web (Martin Sandström)
- Update WagtailUserbar implementation according to latest Wagtail version (Martin Sandström)
- Ignore any mypy error from migrations (Martin Sandström)
- Require Node 16 when running Next.js (Martin Sandström)
- Upgrade to python 3.8.13 in .python-version (Martin Sandström)
- Drop deprecated USE_L10N=True setting as it is default True in Django 4+ (Martin Sandström)

### Fixed
- Make Next.js hmr work again, it broke in Next 12 (Andreas Bernacca)
- Move boilerplate testing to Github Actions (Martin Sandström)
- Fix broken getting started link (@joshuadavidthomas)
- Fix incorrect sync data between environment docs (Martin Sandström)
- Add missing scaffolding documentation link (Martin Sandström)
- Update Next.js to 12.1.6
- Update Wagtail to 2.16.2
- Update Django to 4.0.4
- Update sentry_sdk to 1.5.11
- Update python-dotenv to 0.20.0
- Update django-stubs to 1.10.1
- Update wagtail_headless_preview to 0.2.1
- Update @svgr/webpack to 6.2.1
- Update prettier to to 2.6.2
- Update @sentry/nextjs to to 6.19.7
- Update storybook to 6.4.22
- Update i18next to 21.7.1
- Update swc/core to 1.2.177
- Update swc/jest to 0.2.20
- Update babel/core to 7.17.10
- Update babel-loader to 8.2.5
- Update css-loader to 6.7.1
- Update jest to 28.1.0
- Update jest-junit to 13.2.0
- Update testing-library/jest-dom to 5.16.4
- Update testing-library/react to 12.1.5
- Update testing-library/user-event to 14.1.1
- Ignore Next.js SSG output from version control

-

## 8.6.0 (2022.01.01)

- New: Add guide for publishing storybook (Martin Sandström)
- New: Make it possible to configure Next.js and Storybook ports (Martin Sandström)
- New: Add SVG to example Hero component, to make sure the SVG importing works (Andreas Bernacca)
- Fix: Switch from alpine to slim for the Dockerfile, for easier maintenance (Andreas Bernacca)
- Fix: Remove .babelrc so Next.js uses SWC as compiler (Andreas Bernacca)
- Fix: Make jest use SWC (Andreas Bernacca)
- Fix: Rename master branch to main
- Fix: Changed SVGR-handling to be more inline with their current documentation
- Fix: Upgrade Sentry integration (Martin Sandström)
- Fix: Drop postgresql from Dockerfile
- Fix: Update Wagtail to 2.15.1
- Fix: Update Django to 3.2.10
- Fix: Update frontend dependencies
- Fix: Update python dependencies
- Fix: Update Next.js to 12.0.7
- Fix: Add missing trailing slash to getViewData


## 8.5.0 (2021.05.16)

- Fix: Forward cookies from api to Next.js (Martin Lindvall, Martin Sandström)
- Fix: Add headers in js api response (Martin Lindvall, Martin Sandström)
- Fix: Include custom docker-compose to simplify running local python (Andreas Bernacca, Martin Sandström)
- Fix: Use CSF format when defining Storybook stories (Martin Sandström)
- Fix: Solve issue with muted errors in api calls (Martin Sandström, Martin Lindvall)
- Fix: Enforce CSRF protection on password protected page (Martin Sandström)
- Fix: Fix models.W042 warning by adding default auto field (Martin Sandström)
- Fix: Downgrade to Next.js 10.1 to dynamic import issue in Storybook (Martin Sandström)
- Fix: Activate webpack 5 in Storybook (Martin Sandström)
- Fix: Fix issue serving svg in Storybook (Martin Sandström)
- Fix: Fix bug in scaffolder when generating stories for function component (Martin Sandström)
- Fix: Run Storybook build in CI
- Fix: Update Wagtail to 2.13
- Fix: Update Django to 3.2
- Fix: Update python Sentry
- Fix: Update frontend packages


## 8.4.0 (2021.05.01)

- Fix: Update Wagtail to 2.13 (Martin Sandström)
- Fix: Update Django to 3.2 (Martin Sandström)
- Fix: Update Nextjs to 10.2 (Martin Sandström)
- Fix: Use webpack 5 (Martin Sandström)
- Fix: Add support for Circle CI test insights (Martin Sandström)
- Fix: Drop type ignores in urls by adding custom urlpattern type alias (Martin Sandström)
- Fix: Make sure Next.js uses trailing slash (Martin Sandström)
- Fix: Drop js from wagtail userbar to make it cross platform. Fixes #457 (Andreas Bernacca)
- Fix: Serve Next.js static files from Nginx in production (Martin Sandström)
- Fix: Make sure restricted page access is persisted. Fixes #426 (Martin Sandström)
- Fix: Update all frontend packages
- Fix: Update python-dotenv
- Fix: Update pytest-django
- Fix: Update django-stubs


## 8.3.0 (2021.04.06)

- New: Add guide for handling CSRF Tokens (Martin Sandström)
- Fix: Update Next.js to 10.1.3 (Martin Sandström)
- Fix: Replace withSourceMaps with productionBrowserSourceMaps (Martin Sandström)
- Fix: Add collectstatic instruction to local python setup (Martin Sandström)
- Fix: Move node ignores to frontend gitignore (Martin Sandström)
- Fix: Fix issue with inconsitent indentation in nginx template (Martin Sandström)
- Fix: Fix wrong nginx conf path in `enable_ssl.sh` script (Martin Sandström)
- Fix: Run npm run build in project ci
- Fix: Update testing-library
- Fix: Update babel core
- Fix: Update sentry
- Fix: Update jest-dom
- Fix: Update classnames
- Fix: Update i18next
- Fix: Update Storybook
- Fix: Update css-loader
- Fix: Update react+react-dom
- Fix: Update react-test-renderer
- Fix: Update python-dotenv
- Fix: Update husky to 6.0
- Fix: Update @testing-library/user-event
- Fix: Include all guides in the generated project readme
- Fix: Fix broken link to django styleguide


## 8.2.0 (2021.03.22)

- New: Add guide for adding slack notifications to circleci (Martin Sandström)
- New: Add guide for adding Sentry (Martin Sandström)
- Fix: Solve issue with Sentry not activated in Next.js (Martin Sandström, Martin Lindvall)
- Fix: Improve flexibility by moving headless mixin from base page to each page model (Martin Sandström)
- Fix: Rename fields in timestamp mixin to indicate date (Andreas Bernacca)
- Fix: Fix typo in test method name (Martin Lindvall)
- Fix: Pin boto3 more loosely since the minor is auto updated very frequently (Andreas Bernacca)
- Fix: Implement circleci slack orb 4+ (Martin Sandström)
- Fix: Ignore virtualenv dir when generating translations (Martin Sandström)
- Fix: Add quick info in readme on running Next.js (Martin Sandström)
- Fix: Raise proxy timeout to avoid next.js first load beeing timed out (Martin Sandström)
- Fix: Drop unused redirect middleware (Martin Lindvall)
- Fix: Add automatic transform of redirect in nextjs api external view (Martin Sandström)
- Fix: Cleanup unused env vars from frontend .env (Martin Sandström)
- Fix: Add note on getting reverse proxy working in Linux (@remiBoudreau)
- Fix: Upgrade Next.js to 10.0.9
- Fix: Upgrade Wagtail to 2.13.3
- Fix: Upgrade Djangp to 3.1.7
- Fix: Storybook, Husky, i18next and sentry to latest version


## 8.1.0 (2021.02.13)

- New: Make it possible to serve remote media locally (Martin Sandström)
- New: Rewrite guide for syncing data (Martin Sandström)
- New: Rewrite scaffolding documentation (Martin Sandström)
- New: Add documentation for server provision (Martin Sandström)
- New: Add guide for implementing wagtail-2fa (Martin Lindvall, Martin Sandström)
- New: Rewrite CI deployment guide (Martin Sandström)
- Fix: Clean up outdated documentation (Martin Sandström)
- Fix: Fix issue with dynamic imports not recogized in jest (Martin Sandström)
- Fix: Ignore main branch as well as master in ci (Martin Sandström)
- Fix: Fix mypy typecheck issues (Martin Sandström)
- Fix: Lazy load WagtailUserbar component (Martin Sandström)
- Fix: Fix issue with missing WagtailUserbar component import (Martin Sandström)
- Fix: Use root user when running provison playbook (Martin Sandström)
- Fix: Make sure deploy does not run after provision (Martin Sandström)
- Fix: Upgrade Wagtail to 2.12
- Fix: Upgrade Django to 3.1.6
- Fix: Upgrade Next.js to 10.0.6


## 8.0.6 (2021.02.03)

- Fix: Improve Storbybook 6 support (Andreas Bernacca)
- Fix: Solve issue with wrong path in `example_prod_to_stage.sh` (Martin Sandström)
- Fix: Improve `example_prod_to_stage` documentation (Martin Sandström)
- Fix: Add support for multiple pm2 applications in provisioning (Martin Sandström)
- Fix: Add new cookiecutter variables to separate application domain and ssh host (Martin Sandström)
- Fix: Drop username from ssh host and hard code it to ssh user `deploy` (Martin Sandström)
- Fix: Make SVG handling a bit more robust (Andreas Bernacca)
- Fix: Minimize circleci changes by adding conditions to sentry sourcemap upload (Martin Sandström)
- Fix: Make slack orb conditional in circleci (Martin Sandström)
- Fix: Solve issue with missing WagtailUserbar component import (Martin Sandström)
- Fix: Use root user when running provison playbook (Martin Sandström)
- Fix: Lazy load WagtailUserbar (Martin Sandström)
- Fix: Upgrade Wagtail to 2.12
- Fix: Upgrade Django to 3.1.6


## 8.0.5 (2021.01.17)

- Fix: Solve issue with broken tests (Martin Sandström)
- Fix: Fix issue with missing `wagtail_userbar` field (Martin Sandström)


## 8.0.4 (2021.01.17)

- Fix: Replace ssr pm2 config in provision with next.js pm2 config (Martin Sandström)
- Fix: Include `site.site_name` in `seo_html_title` (Martin Sandström)
- Fix: Add missing `wagtail_userbar` data from backend api (Martin Sandström)
- Fix: Drop redundant assert in email.py (Martin Sandström)
- Fix: Include Next.js process in provision nginx configuration (Martin Sandström)
- Fix: Correct invalid paths in next.js provision env template (Martin Sandström)
- Fix: Include pm2 in server requirements (Martin Sandström)
- Fix: Upgrade django to 3.1.3
- Fix: Upgrade django-storages to 1.11.1
- Fix: Upgrade boto3 to 1.16.56


## 8.0.3 (2021.01.04)

- Fix: Update Next.js to 10.0.4
- Fix: Update Storybook to v6
- Fix: Upgrade frontend test packages and prettier


## 8.0.2 (2020.12.14)

- Add guide on how to build routable pages (Martin Sandström)
- Make it possible to serve custom content types through Next.js (Martin Lindvall, Martin Sandström)
- Convert png to jpg and add support for webp (Martin Lindvall)
- Add multi language support (Martin Sandström)
- Fix: Simplify redirects using new Next.js 10 redirect (Martin Sandström)
- Fix: Move django setting env to config root (Martin Sandström)
- Fix: Use pinned wagtail-factories version (Martin Sandström)
- Fix: Solve issue where DDT where not detected on api (Martin Lindvall, Martin Sandström)
- Fix: Pass host in request to api to make it site aware (Martin Sandström)
- Fix: Enable javascript to access csrf token  (Martin Lindvall)


## 8.0.1 (2020.11.11)

- Fix issue where syncscripts where nog working in docker mode (Martin Sandström)
- Add guide on how to use static site generation (Martin Sandström)
- Fix issue where `api/wagtail.js` `getAllPages` did not work (Martin Sandström)


## 8.0.0 (2020.11.08)

- Replace Create React App with Next.js (Martin Sandström, Mikael Engström)
- Replace Hypernova with Next.js (Martin Sandström, Mikael Engström)
- Update deploy scripts to support Next.js (Mikael Engström)
- Add new "backend-developer-guide" (Martin Sandström)
- Improve docker performance and refactor docker-compose structure (Mikael Engström)
- Add npm shortcut for creating new containers (Martin Lindvall)
- Drop external file logging (Martin Sandström)
- Replace class components with functional components (morrme)
- Add doumentation for running python locally (Martin Sandström)
- Add support for locally running python in syncscripts (Martin Sandström)
- Fix: Improve mypy coverage (Andreas Bernacca, Martin Sandström)
- Fix: Rebuild customuser migrations (Martin Sandström)
- Fix: Change so `serve()` always return json data
- Fix: Drop `django-sslserver` in favor of Nginx ssl handling
- Fix: Use /wt/ namespace for wagtail app
- Fix: Add wagtail background job to provisioning (Martin Lindvall)
- Fix: Update deployment docs (Martin Lindvall)
- Fix: Change default deploy user to "deploy" (Mikael Engström)
- Fix: Override environment variables if they exist (Martin Lindvall)
- Fix: Update Wagtail to 2.11.1
- Fix: Update Django to 3.1.2
- Fix: Update DRF
- Fix: Replace Boto with Boto3 (Martin Lindvall)
- Fix: Add optional slack notification on release (Martin Sandström)
- Fix: Add default cache for renditions (Martin Sandström)
- Fix: Rename web.env to python.env


## 7.0.0 (XXXX.XX.XX) - SKIPPED

- Replace React-Sass-Starterkit with Create React App (Martin Sandström)
- Replace Hastur SSR service with Hypernova (Martin Sandström)
- Add Storybook for component preview (Martin Sandström)
- Add meta preview with wagtail-meta-preview (Andreas Bernacca, Martin Sandström)
- Add provisioning for SSR service (Andreas Bernacca)
- Remove class containers in favor of function components in scaffold CLI (Andreas Bernacca)
- Change postgres to new image (mdillon is deprecated), and use postgres 12 with postgis 2.5 (Andreas Bernacca)
- Fix: Add ability to send slack notifications from CircleCI (Andreas Bernacca)
- Fix: Adopt pattern where --reuse-db is default and --create-db overrides behaviour (Martin Sandström)
- Fix: Retain pip cache in requirements cache on CI (Martin Sandström)
- Fix: Add missing field to image serializer (Andreas Bernacca)
- Fix: Adopt policy for limiting test collection (Martin Sandström)
- Fix: Always show the 10 slowest tests in CI (Martin Sandström)
- Fix: Fix broken canonical value in template (Martin Sandström)
- Fix: Drop deprecated SiteMiddleware. Fixes #189 (Martin Sandström)
- Fix: Use the new pip resolver when installing packages (Martin Sandström)
- Fix: Ignore tests marked as slow in dev (Martin Sandström)
- Fix: Upgrade Wagtail to 2.10
- Fix: Upgrade Python to 3.8
- Fix: Upgrade Sentry SDK
