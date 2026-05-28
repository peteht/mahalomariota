'use strict';

// CONSTANTS
var MIN_DESKTOP_WIDTH = 960;

angular.module('mahaloApp', ['ui.router', 'ngAnimate'])

.config(function($stateProvider, $urlRouterProvider) {
    
    //default view
    $urlRouterProvider.otherwise('/');
    
    $stateProvider
    .state('home', {
        url: '/',
        templateUrl: 'views/section-1.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_intro"
        }
    })
    .state('future-star', {
        url: '/future-star',
        templateUrl: 'views/section-2.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_future_star"
        }
    })
    .state('season-2012', {
        url: '/season-2012',
        templateUrl: 'views/section-3.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_season_2012"
        }
    })
    .state('leader', {
        url: '/leader',
        templateUrl: 'views/section-4.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_leader"
        }
    })
    .state('season-2013', {
        url: '/season-2013',
        templateUrl: 'views/section-5.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_season_2013"
        }
    })
    .state('heisman-hopeful', {
        url: '/heisman-hopeful',
        templateUrl: 'views/section-6.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_heisman_hopeful"
        }
    })
    .state('season-2014', {
        url: '/season-2014',
        templateUrl: 'views/section-7.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_season_2014"
        }
    })
    .state('legacy', {
        url: '/legacy',
        templateUrl: 'views/section-8.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_legacy"
        }
    })
    .state('video', {
        url: '/video',
        templateUrl: 'views/video.html',
        controller: 'MainCtrl',
        data: {
            navId: "nav_intro"
        }
    })
})
.run(function ($rootScope, $timeout, $window, $location) {
    $rootScope.$on('$stateChangeSuccess', function (event) {
        $window.scrollTo(0,0);
        if (!$window.ga)
            return;
        $window.ga('send', 'pageview', { page: $location.path() });
    });
});