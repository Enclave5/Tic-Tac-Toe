import styles from './InformationLayout.module.css';

export const InformationLayout = ({
	currentPlayer,
	setCurrentPlayer,
	isGameEnded,
	setIsGameEnded,
	isDraw,
	setIsDraw,
}) => (
	<>
		<div className={styles.information}>
			{isDraw ? `Ничья` : null}
			{isGameEnded ? `Победа: ${currentPlayer}` : null}
			{!isDraw && !isGameEnded ? `Ходит: ${currentPlayer}` : null}
		</div>
	</>
);
