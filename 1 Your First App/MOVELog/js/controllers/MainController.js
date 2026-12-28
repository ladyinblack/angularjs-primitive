app.controller('MainController', ['$scope', function($scope) {
	$scope.exercises = [
	{
		icon: 'img/pushup.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/pushup.jpg */
		name: 'Pushups',
		count: 20
	},
	{
		icon: 'img/squat.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/squat.jpg */
		name: 'Squats',
		count: 15
	},
	{
		icon: 'img/pullup.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/pullup.jpg */
		name: 'Pullups',
		count: 10
	},
	{
		icon: 'img/row.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/row.jpg */
		name: 'Rows',
		count: 10
	},
	{
		icon: 'img/lunge.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/lunge.jpg */
		name: 'Lunges',
		count: 10
	},
	{
		icon: 'img/stepup.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/stepup.jpg */
		name: 'Step Ups',
		count: 10
	},
	{
		icon: 'img/situp.jpg',		/** https://37d90e336c734061a6822d3f690e9ce5.cc-propeller.cloud/img/situp.jpg */
		name: 'Sit Ups',
		count: 15
	}];

	$scope.increase = function(index) {
		$scope.exercises[index].count += 1;
	};

	$scope.decrease = function(index) {
		$scope.exercises[index].count -= 1;
	};
}]);