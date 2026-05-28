//debounced reisze event for jquery
(function($,sr){

  // debouncing function from John Hann
  // http://unscriptable.com/index.php/2009/03/20/debouncing-javascript-methods/
  var debounce = function (func, threshold, execAsap) {
      var timeout;

      return function debounced () {
          var obj = this, args = arguments;
          function delayed () {
              if (!execAsap)
                  func.apply(obj, args);
              timeout = null;
          };

          if (timeout)
              clearTimeout(timeout);
          else if (execAsap)
              func.apply(obj, args);

          timeout = setTimeout(delayed, threshold || 100);
      };
  }
  // smartresize 
  jQuery.fn[sr] = function(fn){  return fn ? this.bind('resize', debounce(fn)) : this.trigger(sr); };

})(jQuery,'smartresize');

//pull to next gesture
function PullGestureChecker(state, scope){
	//so we can control stuff
	this.stateRef = state;
	this.scopeRef = scope;
	//so our object is smart
	this.allowedStateNames = ['home', 'future-star','season-2012','leader','season-2013','heisman-hopeful','season-2014'];// only these names can trigger next
	this.currentStateName = null;
	this.gestureActive = false;
	this.bottomEdgeBuffer = 50;//will active gesture if edge is within this buffer
	this.gestureTriggerDelay = 1000;
	this.disableEdgeBuffer = 100;//numbers of pixels you have to scroll up to turn it off again
	this.gestureTriggerSensistivity = 30;//you mush pull past this amount to trigger

	this.inTransition = false;//to remove doblicate checks

	this.wheelThreshold = 45;

	//hack for easy page navigation - couldnt find easy wayt o get list of state names
	this.toc = {
		'home':'future-star',
		'future-star':'season-2012',
		'season-2012':'leader',
		'leader':'season-2013',
		'season-2013':'heisman-hopeful',
		'heisman-hopeful':'season-2014',
		'season-2014':'legacy',
	}
}
PullGestureChecker.prototype.attemptGesture = function(bottom_edge_position, page_height){
	this.currentStateName = this.stateRef.current.name;
	//is the curretn page in the allowed list?
	if ((this.allowedStateNames.indexOf(this.currentStateName) > -1) && this.inTransition == false) {
		//we havent yet reached the bottom, so test for bottom
		if (this.gestureActive == false) {
			if (bottom_edge_position + this.bottomEdgeBuffer >= page_height) {
				//we'll allow the gesture in x millseconds
				this.inTransition = true;//make it so we dont check for a bit
				setTimeout(function(){
					this.inTransition = false;
					this.gestureActive = true;
				}.bind(this), this.gestureTriggerDelay);
			};
		};

		if (this.gestureActive == true) {
			//disable if we scroll up a bunch
			if (bottom_edge_position < page_height - this.disableEdgeBuffer) {
				this.gestureActive = false;
			};
			//trigger if distance is huge or momentum is huge
			if (bottom_edge_position >= page_height+this.gestureTriggerSensistivity) {
				this.gestureActive = false;
				this.stateRef.go(this.toc[this.currentStateName]);
			};
		};

	};
}
PullGestureChecker.prototype.attemptWheelGesture = function(new_wheel_delta){
	// console.log(new_wheel_delta+":"+this.gestureActive)
	// console.log(new_wheel_delta)
	//negative delta means we went up. up is bad
	

	if (navigator.userAgent.toLowerCase().indexOf('firefox') > -1) {
        if (new_wheel_delta>0) {
			if (this.gestureActive == true && this.wheelThreshold < new_wheel_delta) {
				this.gestureActive = false;
				this.stateRef.go(this.toc[this.currentStateName]);
			};
		};
    }else {
       if (new_wheel_delta<0) {
			if (this.gestureActive == true && -this.wheelThreshold > new_wheel_delta) {
				this.gestureActive = false;
				this.stateRef.go(this.toc[this.currentStateName]);
			};
		};
    }


}

//WE ARE GONNA ANIMATE THINGS IN 
function StagggerFadeIn(container){
	this.rootContainer = container;
	this.downwardOffset = 1;
	this.initUpwardItems();
	this.initDownwardItems();
	/***** expected html reference
	<div>
		<h1>
			Section VIII
			<strong>Mariota’s Mark</strong>
		</h1>
		<hr/>
	</div>
	<p>
		Scroll to read<br/>
		<img src="/images/arrow-down-sm-green.png" alt="down arrow"/>
	</p>
	***********/
}

StagggerFadeIn.prototype.initUpwardItems = function(){
	//setup
	this.moveUpContainer = this.rootContainer.querySelector('div');
	if (this.moveUpContainer) {
		this.topLine = this.moveUpContainer.querySelector('h1');
		this.strongLine = this.moveUpContainer.querySelector('strong');
		if (!this.strongLine) {
			this.strongLine = this.moveUpContainer.querySelector('h2');
		};
		this.underline = this.moveUpContainer.querySelector('hr');
	}else{
		this.downwardOffset = 0;
	};

	//animation
	var tl = this.upwardTimeline = new TimelineLite({paused:true});
	if (this.topLine) tl.add(TweenLite.fromTo(this.topLine, 1, {opacity:0, y:'+=80'}, {opacity:1, y:'-=80', ease:Quint.easeInOut}), 0);
	if (this.strongLine) tl.add(TweenLite.fromTo(this.strongLine, 1, {opacity:0, y:'+=80'}, {opacity:1, y:'-=80', ease:Quint.easeInOut}), .3);
	if (this.underline) tl.add(TweenLite.fromTo(this.underline, 1, {opacity:0, width:'-=80'}, {opacity:1, width:'+=80', ease:Quint.easeInOut}), .5);

	tl.play();
}

StagggerFadeIn.prototype.initDownwardItems = function(){
	//setup
	this.downwardContainer = this.rootContainer.querySelector('p');
	this.img = this.downwardContainer.querySelector('img');
	//animation
	var tl = this.downwardTimeline = new TimelineLite({paused:true});
	var offset = 0
	if (this.downwardContainer) tl.add(TweenLite.fromTo(this.downwardContainer, 2, {opacity:0, y:'-=80'}, {opacity:1, y:'+=80', ease:Quint.easeInOut}), this.downwardOffset);
	if (this.img) tl.add(TweenLite.fromTo(this.img, 2, {opacity:0, y:'-=120'}, {opacity:1, y:'+=120', ease:Quint.easeInOut}), this.downwardOffset+.3);

	tl.play();
}

//all the pretty counting things 
function IncrementToNumber(container){
	this.container = container;
	this.destinationvalue = 0;
	this.currentValue = 0;
	this.suffix = '';
	this.timeline = new TimelineLite({paused:true});
	TweenLite.set(this.container, {opacity:0});
	this.canPlay = false;
	setTimeout(function(){

		var val = this.container.innerHTML;
		if (val.split('/').length > 1) {
			first = val.split('/')[0];
			this.suffix = '/'+val.split('/')[1];
			this.destinationvalue = Number(first);
		}else{
			this.destinationvalue = Number(this.container.innerHTML);
		};
		
		this.timeline.add(TweenLite.fromTo(this, 1.3, {currentValue:0}, {currentValue:this.destinationvalue, ease:Expo.easeInOut,onStart:function(){
			TweenLite.to(this.container, .4, {opacity:1});
		}, onStartScope:this, onUpdate:function(){
			this.currentValue = Math.round(this.currentValue);
			this.container.innerHTML = this.currentValue+this.suffix;
		},onUpdateScope:this}));

	}.bind(this), 500);


}
IncrementToNumber.prototype.animateToDestination = function(){
	this.canPlay = false;
	this.timeline.play();
}


//if ratio greater than target - make fixed to bottom
//this is currently a memory since a new one is created in each page load
//easiest way to fix is make this a singlton that rebinds the new container through a directive TODO
function MakeFixedIfMatchRatio(container, ratio){
	this.container = container;
	this.targetRatio = Number(ratio);
	this.currentScrollPosition = 0;
	this.currentRatio = $(window).width()/$(window).height();
	this.isFixed = false;//stops us from resetting styles when not needed
	this.scrollThreshold = 1266;

	//window resize
	$(document).on("scroll", this.updateScrollPosition.bind(this));
	// usage:
	$(window).smartresize(this.updateScreensize.bind(this));


	this.updateScrollPosition();
	this.updateScreensize();
}
MakeFixedIfMatchRatio.prototype.updateScrollPosition = function(){
	this.currentScrollPosition = $(window).scrollTop() + $(window).height();
	this.updateElementPosition();
}
MakeFixedIfMatchRatio.prototype.updateScreensize = function(){
	this.currentRatio = $(window).width() / $(window).height();
	this.updateElementPosition();
}
MakeFixedIfMatchRatio.prototype.updateElementPosition = function(){


	if (this.container && this.isFixed == false && this.currentRatio > this.targetRatio && this.currentScrollPosition < this.scrollThreshold) {
		this.isFixed = true;
		TweenLite.set(this.container, {position:'fixed', bottom:'80px'})
	}else if(this.container && this.isFixed == true){

		if(this.currentScrollPosition > this.scrollThreshold || this.currentRatio < this.targetRatio){
			this.isFixed = false;
			this.container.removeAttribute('style');
		}

	}
}
