import { FieldLayout } from './FieldLayout';

export const Field = ({ field, setField, currentPlayer, setCurrentPlayer, isGameEnded }) => {
	const WIN_PATTERNS = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	// field.forEach((fields, indexF) => {
	// 	WIN_PATTERNS.forEach((WIN_PATTERN, indexW) => {
	// 		if (fields[indexF] === WIN_PATTERN) {
	// 			console.log(123);
	// 		}
	// 		console.log(fields[indexF]);
	// 	});
	// });
	const WIN_PATTERN = WIN_PATTERNS.forEach((WIN_PATTERN) => {});

	const fields = field.some((WIN_PATTERN) => {
		console.log(WIN_PATTERNS);
		// setIsGameEnded(true);
	});
	console.log(fields);

	return (
		<FieldLayout
			field={field}
			setField={setField}
			currentPlayer={currentPlayer}
			setCurrentPlayer={setCurrentPlayer}
			isGameEnded={isGameEnded}
		/>
	);
};
