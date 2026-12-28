app.controller('MainController', ['$scope', function($scope) {
	$scope.title = 'Top Sellers in Books';
	$scope.promo = 'Discounts at 15%';
	
	/*
	$scope.product = {
		name: 'The Book of Trees',
		price: 19,
		pubdate: new Date('2014', '03', '08')
	}*/
	
	$scope.products = [
		{
			name: 'The Book of Trees',
			price: 19,
			pubdate: new Date('2014', '03', '08'),
			cover: 'img/the-book-of-trees.jpg',
			likes: 0,
			dislikes: 0
		},
		{
			name: 'Program or be Programmed',
			price: 8,
			pubdate: new Date('2013', '08', '01'),
			cover: 'img/program-or-be-programmed.jpg',
			likes: 0,
			dislikes: 0
		},
		{
			name: 'ASP.NET Core 9 Essentials',
			price: 26.09,
			pubdate: new Date('2025', '01', '04'),
			cover: 'https://content.packt.com/_/image/small/B21788/cover_image.jpg?version=1775873804',
			likes: 0,
			dislikes: 0
		},
		{
			name: 'Unity UI Cookbook',
			price: 41.39,
			pubdate: new Date('2015', '12',' 09'),
			cover: 'https://content.packt.com/_/image/small/B04903/cover_image.jpg?version=1775567920',
			likes: 0,
			dislikes: 0
		}
	];
	$scope.plusOne = function(index) {
		$scope.products[index].likes += 1;
	};
	$scope.minusOne = function(index) {
		$scope.products[index].dislikes += 1;
	};
}]);