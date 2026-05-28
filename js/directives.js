angular.module('mahaloApp').directive('zoomyImage', function($window, $timeout) {
	function link($scope, $element, $attrs)
	{
		if($(window).innerWidth() >= MIN_DESKTOP_WIDTH)
		{		
			var containerSize;
			var jqEle = $($element);
			var imgAspectRatio = jqEle.width() / jqEle.height();
			var containerAspectRatio;
			var initialRun = true;
			var overHang = 50;

			$scope.onResize = function()
			{
				containerSize = {
					width: jqEle.parent().innerWidth(),
					height: jqEle.parent().innerHeight()
				}
				imgAspectRatio = jqEle.width() / jqEle.height();
				containerAspectRatio = containerSize.width / containerSize.height;
				$scope.positionImg();
			}

			$scope.positionImg = function()
			{
				jqEle.width(containerSize.width + overHang * 2);
				if(imgAspectRatio < containerAspectRatio)
				{
					jqEle.width(containerSize.width + overHang * 2);
					jqEle.height('auto');
					jqEle.css("left", "-" + overHang + "px");
				}
				else
				{
					jqEle.height(containerSize.height + overHang * 2);
					jqEle.width('auto');
					jqEle.css("left", "-" + (Math.max(100, (jqEle.width() - containerSize.width) / 2))  + "px");
				}
				if(initialRun)
				{
					// we need to use a javascript animation here because we are using a long animation time for the scale
					jqEle.animate({
						opacity: 1
					}, 'slow');
				}
				initialRun = false;
			}
			angular.element($window).bind('resize', function() {
				$scope.onResize();
			});
			$timeout($scope.onResize, 1000);
			$timeout($scope.onResize, 5000);
			// $scope.onResize();

			$scope.$on("$destroy", destroyDirective);
			function destroyDirective(){
				angular.element($window).bind('resize', function() {
					$scope.onResize();
				});
			} 
		}
	}
	return {
		link: link
	}
}).directive('staggerFadeIn', function(){
	return{
		restrict: 'A',
		replace: 'false',
		link: function(scope, elems, attrs){
			if($(window).innerWidth() >= MIN_DESKTOP_WIDTH)
			{
			var element = elems[0];//first element is same element that had directive
			var animator = new StagggerFadeIn(element);//does all work, add logic here to do need things
			}					
		}
	};
}).directive('fixIfScreenWide', function(){
	return{
		restrict: 'A',
		replace: 'false',
		link: function(scope, elems, attrs){
			var element = elems[0];//first element is same element that had directive
			var adjustor = new MakeFixedIfMatchRatio(element, attrs['fixIfScreenWide']);//does all work, add logic here to do need things	
		}
	};
}).directive('animateNumber', function(){
	return{
		restrict: 'A',
		replace: 'false',
		link: function(scope, elems, attrs){
			//we're going to take each screen, make aniamtions for all the numbers
			//and store all teh animations in an array on scope
			//then use scope to trigger the animations
			var element = elems[0];//first element is same element that had directive
			var numbers = element.querySelectorAll('dd');
			var animation_list = [];
			for (var i = 0; i < numbers.length; i++) {
				var elem = numbers[i];
				var adjustor = new IncrementToNumber(elem);//does all work, add logic here to do need things	
				//adjustor.animateToDestination();
				animation_list.push(adjustor);
			};
			scope.numberAnimations.push(animation_list);
		}
	};
}).directive('clearNumberAnimations', function(){
	return{
		restrict: 'A',
		replace: 'false',
		//hack to clear out the above array of blocks of animating numbers
		link: function(scope, elems, attrs){
			scope.numberAnimations = [];
			scope.panelIndex = 0;
		}
	};
}).directive('positionMeCorrectly', function(){
	return{
		restrict: 'A',
		replace: 'false',
		link: function(scope, elems, attrs){
			// scope.distFromTop = 100;
			var contentHeight = 275;
			var containerHeight = $(elems[0]).height() + 62;
			var windowHeight = $(window).height();
			scope.distFromTop = Math.min(containerHeight, windowHeight) - contentHeight;
		}
	};
}).directive('swipeShow', function($timeout){
	return{
		restrict: 'A',
		replace: 'false',
		link: function(scope, elems, attrs)
		{
			$timeout(function()
			{
				scope.slideShow = new Swiper(elems[0].children[0],{
					pagination: elems[0].querySelector('.pagination'),
					loop:true,
					paginationClickable: true,
					calculateHeight: true,
					simulateTouch: false
				});
			});

			scope.prevSlide = function()
			{
				scope.slideShow.swipePrev();
			}
			scope.nextSlide = function()
			{
				scope.slideShow.swipeNext();
			}
		}
	};
});
