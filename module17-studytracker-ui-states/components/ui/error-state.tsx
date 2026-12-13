import { Button } from "./button";
import { Card } from "./card";

type ErrorStateProps = {
  onRetry: () => void;
};

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <Card className="state-card error-state" role="alert">
      <span className="state-icon" aria-hidden="true">!</span>
      <h2>Не вдалося завантажити заняття</h2>
      <p>Перевір з’єднання та спробуй ще раз.</p>
      <Button onClick={onRetry}>Спробувати ще раз</Button>
    </Card>
  );
}
