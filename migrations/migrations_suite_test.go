package migrations_test

import (
	"fmt"
	"go-lms-of-pupilfirst/configs"
	"go-lms-of-pupilfirst/migrations"
	"go-lms-of-pupilfirst/pkg/database"
	"testing"

	"github.com/jinzhu/gorm"
	. "github.com/onsi/ginkgo"
	. "github.com/onsi/gomega"
)

func TestMigrations(t *testing.T) {
	RegisterFailHandler(Fail)
	RunSpecs(t, "Migrations Suite")
}

var _ = Describe("Migration", func() {
	var dbLms *gorm.DB

	BeforeEach(func() {
		var err error
		dbLms, err = ConnectToDb()
		if err != nil {
			errWrapped := fmt.Sprintf("Error during connecting to db: %s", err.Error())
			Fail(errWrapped)
		}
	})
	AfterEach(func() {
		dbLms.Close()
	})
	It("Should migrate into db", func() {
		migrations.Migrate(dbLms)
	})
})

func ConnectToDb() (*gorm.DB, error) {
	dbConfig, err := configs.LoadConfig()
	if err != nil {
		return nil, err
	}
	dbConfig.Storage.Database = "go_lms"
	db, err := database.Initialize(dbConfig.Storage)
	if err != nil {
		return nil, err
	}

	return db, nil
}
