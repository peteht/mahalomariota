<?php
/**
 * Groups configuration for default Minify implementation
 * @package Minify
 */

/** 
 * You may wish to use the Minify URI Builder app to suggest
 * changes. http://yourdomain/min/builder/
 *
 * See http://code.google.com/p/minify/wiki/CustomSource for other ideas
 **/

return array
(
	'js' => array
	(
		'//lib/jquery/jquery-1.11.1.min.js', 
		'//lib/gsap/TweenLite.min.js', 
		'//lib/gsap/plugins/CSSPlugin.min.js', 
		'//lib/danehansen/EventDispatcher.js', 
		'//lib/danehansen/Sprite.js', 
		'//lib/danehansen/ForwardRewind.js', 
		'//js/idangerous.swiper.min.js', 
		'//lib/angular/angular.js', 
		'//lib/angular/angular-ui-router.js', 
		'//lib/angular/angular-animate.js', 
		'//lib/gsap/TimelineLite.min.js', 
		'//lib/gsap/easing/EasePack.min.js', 
		'//js/app.js', 
		'//js/services.js', 
		'//js/directives.js', 
		'//js/game-service.js', 
		'//js/controllers.js', 
		'//js/scripts.js', 
		'//js/sts.js', 
		'//js/froogaloop.min.js'
	),
	'css' => array
	(
		'//css/animate.css',
		'//css/reset.css',
		'//css/fonts.css',
		'//css/main.css',
	),
);