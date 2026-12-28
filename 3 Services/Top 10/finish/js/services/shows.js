app.factory('shows', ['$http', function($http) {
	return $http
	.get('https://content.codecademy.com/courses/ltp4/shows-api/shows.json')
	.error(function(err) {
		console.error('Could not load emails:', err);
	});
}]);