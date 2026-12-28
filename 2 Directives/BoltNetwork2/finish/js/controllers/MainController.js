app.controller('MainController', ['$scope', function($scope) {
	$scope.programs = [
		{
			series: "Sherlock",
			series_img: "img/sherlock.jpg",
			genre: "Crime drama",
			season: 3,
			episode: "The Empty Hearse",
			description: "Two years after his reported Reichenbach Fall demise, Sherlock, who has been cleared of all fraud charges against him, returns with Mycroft's help to a London under threat of terrorist attack.  John has moved on and has a girlfriend, Mary Morstan.  Sherlock enlists Molly to assist him, but when John is kidnapped by unknown assailants and is rescued by Sherlock and Mary, John returns to help find the terrorists and an underground plot to blow up the Houses of Parliament dring an all night sitting on Guy Fawkes Night.",
			datetime: new Date(2014, 11, 31, 21, 00, 00, 00)
		},
		{
		  series: "The Outer Limits",
		  series_img: "img/TheOuterLimits_(2005).jpg",
		  genre: "Science fiction/Dark fantasy",
		  season: 1,
		  episode: "I, Robot",
		  description: "Dr. Link is working on the central memory of a robot, Adam, when it suddenly activates and attacks him.  A lab assistant eters the room in time to see Adam smashing up the laboratory before crashing through a window and escaping, while Dr. Link is left dead.  Later, a police officer finds Adam in a back alley, and Adam, apparently remembering nothing of the incident, asks the office to contact Dr. Link.  Adam is taken to a cell and preparations are made to disassemble it.  Mina, Dr. Link's daughter, contacts a lawyer, Thurman Cutler, who pushes for a murder trial, insisting that Adam is his client and not simply a machine.  A court hearing begins, and the prosecutor pushes for dismissal of the case on the grounds that Adam is just a machine.  Cutler argues that, although Adam is clearly not human, it possesses intelligence and will, and, on that basis, deserves a trial.  Cutler begins to look into Dr. Link's financial records and finds that he was working for a defense contractor, eventually discovering that Dr. Link was working to turn Adam into a weapon.  Cutler argues, with supporting evidence of financial accounts and company memos, that Dr. Link was forced into attempting to rewrite Adam's central programming, effectively lobotomizing it, and that Adam reacted in the way any human might when faced with death.  The court eventually finds that Adam is a person and will stand trial for the murder of Dr. Link.  As it is being led away, Adam sees the prosecuting attorney in danger of being run over and rescues her, sacrificing its own life in the process.",
		  datetime: new Date(1995, 07, 23, 22, 00, 00, 00)
		}
	]
}]);