package models_test

import (
	"go-lms-of-pupilfirst/cmd/models"
	"go-lms-of-pupilfirst/migrations"
	"testing"

	. "github.com/onsi/ginkgo"
	. "github.com/onsi/gomega"
	"github.com/pkg/errors"
)

func TestModels(t *testing.T) {
	RegisterFailHandler(Fail)
	RunSpecs(t, "Models Suite")
}

var _ = Describe("Configuration", func() {
	AfterSuite(func() {
		models.CloseDB()
	})

	BeforeSuite(func() {
		db, err := ConnectToTestDatabase()
		if err != nil {
			e := errors.Wrapf(err, "models_suite_test: Connecting to db")
			Fail(e.Error())
		}
		migrations.Migrate(db)
	})
})
