image:
	docker run --name postgres -p 5432:5432 -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=testing1234 -d postgres:latest
db:
	docker exec -it postgres createdb --user postgres --password go_lms
test_db:
	docker exec -it postgres createdb --user postgres --password go_lms_test
clean:
	docker exec -it postgres dropdb --user postgres --password go_lms
purge:
	docker stop postgres
	docker container rm postgres
