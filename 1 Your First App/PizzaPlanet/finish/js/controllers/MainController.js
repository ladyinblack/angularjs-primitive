app.controller('MainController', ['$scope', function($scope) {
	$scope.today = new Date();
	
	$scope.appetizers = [
	{
		name: 'Caprese',
		description: 'Mozzarella, tomatoes, basil, balsmaic glaze.',
		price: 4.95
	},
	{
		name: 'Mozzarella Sticks',
		description: 'Served with marinara sauce.',
		price: 3.95
	},
	{
		name: 'Bruschetta',
		description: 'Grilled bread garlic, tomatoes, olive oil.',
		price: 4.95
	}];

	$scope.mains = [
	{
		name: 'Fiery Veg',
		description: 'Jalapenos, Mushroom, Peppedew Piquante Peppers, Red Onion, with a Fiery base sauce and Mozzarella Cheese.',
		price: 3.99
	},
	{
		name: 'Cheesy Garlic & Mixed Veg',
		description: 'Mushroom, Red Onion, Green Pepper, Cheddar Cheese, Parmesan & Oregano with a hint of Garlic, with a Marinara base sauce and Mozzarella Cheese.',
		price: 5.49
	},
	{
		name: 'Mexicana Vegan',
		description: 'Soya mince, Diced Tomato, Green Pepper, Jalapenos, Red Onion, Spring Onion with a Marinara base sauce and Mozzarella Cheese.',
		price: 5.49
	}];
	
	$scope.extras = [
	{
		name: 'Loaded Cheesy Chips',
		description: 'Large chips topped with cheese sauce.',
		price: 4.49
	},
	{
		name: 'Tofu/Tempeh Sizzlers',
		description: '10 Tofu or Tempeh Cocktail sausages with a Dip of your Choice.',
		price: 4.99
	},
	{
		name: 'Loaded Garlic Bread',
		description: '4 pieces of delicious garlic bread with AdLife Peri-Peri Slice!',
		price: 5.49
	}];
}]);