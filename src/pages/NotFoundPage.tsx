import { Button } from '../components/Button/Button';
import { StateBox } from '../components/StateBox/StateBox';

export function NotFoundPage() {
  return (
    <div className="container">
      <StateBox
        kind="error"
        title="Page not found"
        message="The page you requested does not exist or may have moved."
        action={<Button to="/">Back to home</Button>}
      />
    </div>
  );
}
