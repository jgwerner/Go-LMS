package handlers

import "github.com/gin-gonic/gin"

func pingHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "pong",
	})
}

func loginHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "id",
	})
}

func registationHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "registered",
	})
}

func dashboardHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"name":    "user",
		"surname": "mystery",
	})
}

func courseHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"name":    "course1",
		"content": "sample_content",
	})
}

func commentHandler(c *gin.Context) {
	c.JSON(200, gin.H{
		"name":   "commment",
		"author": "aa",
	})
}

func userHandler(c *gin.Context) {

}

func certHandler(c *gin.Context) {

}

func quizzHandler(c *gin.Context) {

}
