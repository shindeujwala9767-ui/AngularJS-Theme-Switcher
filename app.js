var app = angular.module("themeApp", []);

app.controller("ThemeController", function($scope) {

    /* Default Theme */
    $scope.currentTheme = "light-theme";

    /* Load saved theme */
    if(localStorage.getItem("selectedTheme")) {
        $scope.currentTheme = localStorage.getItem("selectedTheme");
    }

    /* Theme Switch Function */
    $scope.setTheme = function(themeName) {
        $scope.currentTheme = themeName;
        localStorage.setItem("selectedTheme", themeName);
    };

});