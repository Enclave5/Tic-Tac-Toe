import styles from './FieldLayout.module.css';

export const FieldLayout = ({ field, setField, currentPlayer, setCurrentPlayer, isGameEnded }) => (
	<div className={styles.divButtons}>
		{field.map((fields, index) => {
			return (
				<button
					className={styles.fieldButton}
					key={index}
					onClick={() =>
						fields === '' || !isGameEnded
							? setField([
									...field.slice(0, index),
									currentPlayer,
									...field.slice(index + 1),
								])
							: null
					}
				>
					{fields}
				</button>
			);
		})}
	</div>
);
