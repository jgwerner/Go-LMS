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

func pingHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "pong",
	})
}

func fetchHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "fetching",
	})
}
func loginHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "ook",
	})
}

func registerHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "ok",
	})
}
func deleteHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "removed",
	})
}

func updateCourseHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "updated",
	})
}

func newCourseHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "added",
	})
}

func removeCourseHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "removed",
	})
}

// ApplyRoutes applies router to gin engine
func ApplyRoutes(r *gin.Engine, auth *auth.Authenticator, db *gorm.DB) {
	models.SetRepoDB(db)
	authenticator = auth
	apiUsers := r.Group("/users")
	{
		apiUsers.POST("/", fetchHandler)
		apiUsers.POST("/login", loginHandler)
		apiUsers.POST("/signup", registerHandler)
		apiUsers.DELETE("/:id", deleteHandler)
	}
	apiCourses := r.Group("/courses")
	{
		apiCourses.PUT("/new", newCourseHandler)
		apiCourses.PUT("/update", updateCourseHandler)
		apiCourses.DELETE("/:id", removeCourseHandler)
	}
}
