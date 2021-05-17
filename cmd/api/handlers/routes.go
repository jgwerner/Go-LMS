package handlers

import (
	"go-lms-of-pupilfirst/pkg/auth"

	"go-lms-of-pupilfirst/cmd/models"

	"github.com/gin-gonic/gin"
	"github.com/jinzhu/gorm"
)

var (
	authenticator *auth.Authenticator
)

// ApplyRoutes applies router to gin engine
func ApplyRoutes(r *gin.Engine, auth *auth.Authenticator, db *gorm.DB) {
	models.SetRepoDB(db)
	authenticator = auth
	apiV1 := r.Group("/v1")
	{
		apiV1.GET("/ping", pingHandler)
		apiV1.POST("/login", loginHandler)
		apiV1.POST("/comment", commentHandler)
		apiV1.DELETE("/comment", commentHandler)
		apiV1.POST("/users", userHandler)
		apiV1.DELETE("/users", userHandler)

	}
}
