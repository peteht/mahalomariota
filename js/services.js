'use strict';

/* Services */

angular.module('mahaloApp').service('navPositioner', positionNavAccent);

function positionNavAccent()
{
	var navAccent = document.getElementById('accent');


	this.positionAccent = function(navElement)
	{
		$("body > header nav li").removeClass('active');
		$(navElement).addClass('active');
		if(navElement.id == "nav_home")
		{
			navAccent.style.width = '0px';
			navAccent.style.left = navElement.offsetLeft + 0 + 'px';
		}
		else
		{
			navAccent.style.width = navElement.scrollWidth + 0 + 'px';
			navAccent.style.left = navElement.offsetLeft + 0 + 'px';
		}
	}
}