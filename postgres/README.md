You can make migrations via gobuffalo package (soda)

## Available commands

```make image``` (docker required) - It starts new container from postgres image in latest version. It uses default specified password **testing1234** and username **postgres**
*(docker required)*
```make db``` - It create database **go_lms**
```make test_db``` - It also create database with name **go_lms_test** *will be removed in the future*
```make clean``` - It drops db *without*  removing a container
```make purge``` - It stop and completely remove a container