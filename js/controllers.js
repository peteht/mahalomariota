'use strict';

angular.module('mahaloApp').controller('MainCtrl', ['$scope', '$http', '$state', 'gameService', 'navPositioner', function($scope, $http, $state, gameService, navPositioner) {

	var offsetsAndEffects = [];
	var numTriggers;
	var sneakPeakAmount;

	//we use this object to test for pull gestures in scroll evrnt below
	$scope.PullGestureChecker = new PullGestureChecker($state, $scope);
	$scope.stateRef = $state;

	var ooyalaPlayer;
	$scope.playPac12Video = function()
	{
		$("#pac12_player").addClass('showing');
		ooyalaPlayer.play();
	}
	$scope.playVimeoVideo = function(vimeoIframeClass)
	{
		var vimeoVideo = document.querySelector("." + vimeoIframeClass);
		var vimeoPlayer = $f(vimeoVideo);
		// console.log('vimeo play button pressed');
		$("#vimeo_video").addClass('showing');
		vimeoPlayer.api("play");
	}
	$scope.init = function() 
	{
		navPositioner.positionAccent(document.getElementById($state.current.data.navId.toLowerCase()));

		loadGames();

		if($state.current.data.navId == 'nav_season_2014') {

			OO.ready(function() {
				var playerConfiguration = {
					playlistsPlugin: {"data":[]},
					autoplay: false,
					loop: false,
					height: '',
					width: '',
					showAdMarquee: false,
					useFirstVideoFromPlaylist: false,
					showInAdControlBar: false
				};


				ooyalaPlayer = OO.Player.create('playerContainer', 'RnOXQ0cjo0U0YBIv6XPtg4SgCBPIGnBA', playerConfiguration);

			});
		}
	    
	    $('#more_honors').hide();
	    $('#view_all_records').click(function() {
	        $('#more_honors').slideToggle();
	    });
	}



	$scope.takingReignsSlides = [{
		imgSrc: "slides/mini_sliders/section-2-1.jpg",
		caption: "Oregon vs. Arkansas State - Eric Evans 9.1.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-2-2.jpg",
		caption: "Oregon vs. Fresno State - Eric Evans 9.8.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-2-3.jpg",
		caption: "Oregon vs Tennessee Tech - Eric Evans 9.15.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-2-4.jpg",
		caption: "Oregon vs Arizona - Eric Evans 9.22.12"
	}];

	$scope.calLoveSlides = [{
		imgSrc: "slides/mini_sliders/section-3-1.jpg",
		caption: "Oregon vs USC - Eric Evans 11.3.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-3-2.jpg",
		caption: "Oregon vs USC - Eric Evans 11.3.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-3-3.jpg",
		caption: "Oregon vs Cal - Larry Placido 11.10.12"
	},
	{
		imgSrc: "slides/mini_sliders/section-3-4.jpg",
		caption: "Oregon vs Cal - Larry Placido 11.10.12"
	}];
	$scope.assassinSlides = [{
		imgSrc: "slides/mini_sliders/section-4-1.jpg",
		caption: "After Arizona - 10.2.14"
	},
	{
		imgSrc: "slides/mini_sliders/section-4-2.jpg",
		caption: "Before Oregon State - 2014"
	},
	{
		imgSrc: "slides/mini_sliders/section-4-3.jpg",
		caption: "At a press conference - 2013"
	},
	{
		imgSrc: "slides/mini_sliders/section-4-4.jpg",
		caption: "With O-lympics - courtesy of O Heroes"
	}];
	$scope.heismanSlides = [{
		imgSrc: "slides/mini_sliders/section-5-1.jpg",
		caption: "Oregon vs. Washington - Eric Evans 10.12.13"
	},
	{
		imgSrc: "slides/mini_sliders/section-5-2.jpg",
		caption: "Oregon vs. Washington - Eric Evans 10.12.13"
	},
	{
		imgSrc: "slides/mini_sliders/section-5-3.jpg",
		caption: "Oregon vs. Washington - Eric Evans 10.12.13"
	},
	{
		imgSrc: "slides/mini_sliders/section-5-4.jpg",
		caption: "Oregon vs. Washington - Eric Evans 10.12.13"
	}];
	$scope.adversitySlides = [{
		imgSrc: "slides/mini_sliders/section-7-1.jpg",
		caption: "Oregon vs. Washinginton State - Eric Evans 9.20.14"
	},
	{
		imgSrc: "slides/mini_sliders/section-7-2.jpg",
		caption: "Oregon vs. Arizona - Eric Evans 10.2.14"
	},
	{
		imgSrc: "slides/mini_sliders/section-7-3.jpg",
		caption: "Oregon vs. Arizona - Eric Evans 10.2.14"
	},
	{
		imgSrc: "slides/mini_sliders/section-7-4.jpg",
		caption: "Oregon vs. Arizona - Eric Evans 10.2.14"
	}];

	function loadGames()
	{
		var games = gameService.getGames();
		// console.log(games);
		$scope.games = games;
	}

	function createEffectTriggers()
	{	

		$('.on_view_fade, .on_view_play, .firstNumberPanel').each(registerHeights);
		numTriggers = offsetsAndEffects.length;
	}
	function registerHeights()
	{
		if($(this).hasClass('on_view_play'))
		{
			var desiredEffect = 'play';
		}
		else if($(this).hasClass('on_view_fade'))
		{
			var desiredEffect = 'fade';
		}
		else{
			var desiredEffect = 'firstNumberPanel';
		}
		if($(this).data('sneak-peek'))
		{
			sneakPeakAmount = $(this).data('sneak-peek');
		}
		else
		{
			sneakPeakAmount = 200;
		}
		offsetsAndEffects.push({
			top: $(this).offset().top,
			bottom: $(this).offset().top + $(this).innerHeight(),
			effect: desiredEffect,
			element: $(this),
			sneakPeakAmount: sneakPeakAmount
		});
	}
	function scrolled(evt)
	{
		var topOfWindow = $(window).scrollTop();
		var bottomOfWindow = $(window).scrollTop() + $(window).height();
		// console.log(topOfWindow, bottomOfWindow);

		for(var i = 0; i < numTriggers; i++)
		{
			// console.log(offsetsAndEffects[i].top);
			if(bottomOfWindow - offsetsAndEffects[i].sneakPeakAmount > offsetsAndEffects[i].top && topOfWindow < offsetsAndEffects[i].bottom)
			{
				if(offsetsAndEffects[i].effect == 'fade')
				{
					offsetsAndEffects[i].element.css('opacity', '1');	
				}
				if(offsetsAndEffects[i].effect == 'play')
				{
					if($(window).innerWidth() > MIN_DESKTOP_WIDTH)
					{
						offsetsAndEffects[i].element.get(0).play();
					}
				}
				if(offsetsAndEffects[i].effect == 'firstNumberPanel' && bottomOfWindow - offsetsAndEffects[i].sneakPeakAmount-200 > offsetsAndEffects[i].top)
				{
					if ($scope.numberAnimations) {
						var animations = $scope.numberAnimations[0];
						for (var i = 0; i < animations.length; i++) {
							animations[i].animateToDestination();
						};
					};
				}
			}
		}

		//ADDED FOR PAGE BOTTOM PULL TO NEXT
		var bottom_edge = $(window).scrollTop() + $(window).height();//a hard pull to next with be greater than page height by X pixels
		var page_height = $('body').height(); // this will be wihtin 20 pix or so of bottom edge
		$scope.PullGestureChecker.attemptGesture(bottom_edge, page_height);
	}
	//IE doesn't get wheel events, so we're going to keep the scroll threshold
	//and just add this wheel delta to the scroll gesture object
	$(window).on('mousewheel DOMMouseScroll', function(event){
		var wheel_delta = 0;
		if (navigator.userAgent.toLowerCase().indexOf('firefox') > -1) {
	        wheel_delta = event.originalEvent.detail;
	    }else {
	        wheel_delta = event.originalEvent.wheelDelta;
	    }
	    //you must already be at the bottom fo the page using scroll events for this to work
	    $scope.PullGestureChecker.attemptWheelGesture(wheel_delta);
	});


	var seasonSwiper = new Swiper('#gallery_season > .swiper-container',{
		loop:true,
		calculateHeight: true,
		simulateTouch: false
	});
	var statsSwiper = new Swiper('.game_by_game .swiper-container',{
		loop:false,
		grabCursor: false,
		calculateHeight: true,
		simulateTouch: false
	});

	function seasonSwiperPrevSlide(evt)
	{
		evt.preventDefault();
		seasonSwiper.swipePrev();
	}
	function seasonSwiperNextSlide(evt)
	{
		evt.preventDefault();
		seasonSwiper.swipeNext();
	}
	function statsSwiperPrevSlide(evt)
	{
		evt.preventDefault();
		statsSwiper.swipePrev();
		$scope.panelIndex--;
		if ($scope.panelIndex<0) {
			$scope.panelIndex = $scope.numberAnimations.length-1;
		};
		triggerPanelAnimations();
	}
	function statsSwiperNextSlide(evt)
	{
		evt.preventDefault();
		statsSwiper.swipeNext();
		$scope.panelIndex++;
		if ($scope.panelIndex>=$scope.numberAnimations.length) {
			$scope.panelIndex = 0;
		};
		triggerPanelAnimations();
	}

	function triggerPanelAnimations(){
		if ($scope.numberAnimations) {
			var animations = $scope.numberAnimations[$scope.panelIndex];
			for (var i = 0; i < animations.length; i++) {
				animations[i].animateToDestination();
			};
		};
	}

	function showGallery(evt)
	{
		evt.preventDefault();
		$("#gallery_wrapper").addClass('visible');
	}
	function closeGallery(evt)
	{
		evt.preventDefault();
		$("#gallery_wrapper").removeClass('visible');
	}

	
	
	$("#gallery_season .slide_prev").on("click", seasonSwiperPrevSlide);
	$("#gallery_season .slide_next").on("click", seasonSwiperNextSlide);
	$('.game_by_game').on('click', 'a.prev_week', statsSwiperPrevSlide);
	$('.game_by_game').on('click', 'a.next_week', statsSwiperNextSlide);

	$(".show_gallery").on("click", showGallery);
	$(".close_gallery").on("click", closeGallery);

	$("#nav_share").on("click", showSocial);
	$(".close_social").on("click", closeSocial);

	if($(window).innerWidth() > MIN_DESKTOP_WIDTH)
	{
		new ForwardRewind(document.querySelector(".oh"),5,22, 60);
	}

	createEffectTriggers();


	$(document).on("scroll", scrolled);
	scrolled(); 




	function showSocial(evt)
	{
		// console.log('social clicked');
		evt.preventDefault();
		$("#share_wrapper").addClass('visible');
	}
	function closeSocial(evt)
	{
		// console.log('social closed');
		evt.preventDefault();
		$("#share_wrapper").removeClass('visible');
	}

	$scope.init();


	
}]).controller('navManager', ['$scope', '$rootScope', '$state', function($scope, $rootScope, $state) {

	$scope.navState = 'closed';
	// console.log($state);

	var containerSize;
	
	$scope.triggered = function()
	{
		if($scope.navState == 'open') 
		{
			$scope.navState = 'closed';
		}
		else
		{
			$scope.navState = 'open';
		}
	}

	$rootScope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams){ 
		$scope.navState = 'closed';
	});
}]);




//checking for console panel to be open so we can type ina  neat message
var can_show_easter_egg = true;
var message = [
	'                                                                                    ',
	'                                                                                   ',
	'                                                                                    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMmmmmMMMMmmmmMMMMMmmmMMMMNmmmmmMMMNmmMMMMmdmNMMmmmmmmmmNMNmmNMMMMMMMMM    ',
	'    MMMMMM````dMMN.```mMMMy```mMMM/``````oMo``NM+``.``:m:```````sM/``-MMMMMMMMM    ',
	'    MMMMMM` ` oMMh `  mMMM- . oMMM/ `NN/ `N+  Ns  hNm` /NNN` /NNMm``` dMMMMMMMM    ',
	'    MMMMMM` / .MM/ /  mMMd .y .MMM/ `MM+  N+  N+  NMM. :MMM` /MMMo +/ +MMMMMMMM    ',
	'    MMMMMM` y` dN` y  mMM/ oN` hMM/ `dh- /M+  N+  NMM. :MMM` /MMN. dy `NMMMMMMM    ',
	'    MMMMMM` y/ oh :h  mMN` dM/ /MM/  -. -hM+  N+  NMM. :MMM` /MMy .MN` yMMMMMMM    ',
	'    MMMMMM` yh .+ sh  mMo  //- `mM/ `NN: .M+  N+  NMM. :MMM` /MM- .//` -MMMMMMM    ',
	'    MMMMMM` yN` ` mh  mN. :ooo` sM/ `MM/ `M+  N+  NMM. :MMM` /Md  +oo/  dMMMMMM    ',
	'    MMMMMM` yM+  -Mh  my  mMMM/ .M/ `MM/ `M+  Nh  +hs  sMMM` /M/ -MMMN` +MMMMMM    ',
	'    MMMMMM:-hMd--sMd--N+-/MMMMh--mo-:MMs-:Ns--MMh/:-:/hMMMM:-oN:-sMMMMo-/MMMMMM    ',
	'    MMMMMMMNMMMNNMMMNMMMNMMMMMMNNMMNMMMMNMMMNMMMMMMMMMMMMMMMNMMNNMMMMMMNMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMMoooooooooooooooooooooooooooooooooooooNMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMH    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............NMMMMMMMMMM-............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM............./++++++++++.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............ydddddddddh.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............dMMMMMMMMMN.............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.............hNNNNNNNNNm.............mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.............-----------.............mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMM.....................................mMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMM-....................................mMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMdddddddddddddddddddddddddddddddddddddMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMN    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM    ',
	'    MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMN    ',
	'                                                                                    ',
	'                                                                                   ',
	'                                                                                    ',
	];

window.onresize = function(){

	positionSlideShowVertically();

	return;
	 if((window.outerHeight-window.innerHeight)>100 && can_show_easter_egg == true){
	 	can_show_easter_egg = false;
	 	console.clear();
	 	//give them a  second or two to get to the console
	 	setTimeout(function(){
	 		for (var i = message.length - 1; i >= 0; i--) {
	 			setTimeout(function(){
	 				console.groupEnd()
	 				console.log('%c '+message.shift(), 'background: #222; color: #bada55')
	 			}, i*100);
	 		};
	 	}, 2000)
	 }
}
function positionSlideShowVertically()
{
	var slideShowContainer = $("#gallery_season");
	var availHeight = Math.min(slideShowContainer.height(), $(window).height());
	var topOffset = availHeight /2;
	slideShowContainer.css({
		marginTop: 0 - topOffset
	})

} 
$(window).load(assetDependentFunctions);

function assetDependentFunctions()
{
	positionSlideShowVertically();
}




