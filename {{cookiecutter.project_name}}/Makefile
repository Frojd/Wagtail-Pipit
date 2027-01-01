init:
	git flow init
	cp docker/config/python.example.env docker/config/python.env
	ln -nfs $(PWD)/.githooks/pre-push.sh .git/hooks/pre-push
	ln -nfs $(PWD)/.githooks/pre-commit.sh .git/hooks/pre-commit
	ln -nfs $(PWD)/.githooks/bump-version.sh .git/hooks/post-flow-release-start
	ln -nfs $(PWD)/.githooks/bump-version.sh .git/hooks/post-flow-hotfix-start
	mkdir -p src/media
	mkdir -p src/static
	docker compose up -d
	cd frontend && npm install && npm run dev

test:
	docker compose run --rm python test
	cd frontend && npm run test

.PHONY: e2e
e2e:
	@project="{{cookiecutter.project_slug}}_e2e_$$$$"; \
	docker compose -p "$$project" -f docker-compose-e2e.yml up -d --build --wait && (cd e2e && npm test); \
	status=$$?; \
	docker compose -p "$$project" -f docker-compose-e2e.yml down -v; \
	exit $$status

fixcode:
	docker compose exec python ruff format .
	docker compose exec python ruff check --fix .
	cd frontend && npm run fixcode

translate:
	docker compose exec python bash -c "python manage.py makemessages -l sv_SE --ignore=venv"

coverage:
	docker compose exec python coverage run -m pytest --ds=pipit.settings.test
	docker compose exec python coverage html

typecheck:
	docker compose run --rm python typecheck
