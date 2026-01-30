module.exports = function (grunt) {

  grunt.initConfig({

    less: {
      development: {
        files: {
          "dist/css/style.min.css": "src/less/style.less"
        }
      }
    },

    uglify: {
      build: {
        files: {
          "dist/js/sorteador.min.js": ["src/js/sorteador.js"]
        }
      }
    }

  });

  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  grunt.registerTask('default', ['less', 'uglify']);
};
