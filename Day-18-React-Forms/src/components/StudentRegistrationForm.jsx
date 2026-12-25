import ControlledRegistrationForm from './ControlledRegistrationForm';
import UncontrolledRegistrationForm from './UncontrolledRegistrationForm';

export default function StudentRegistrationForm({ mode = 'controlled', onRegister }) {
  return mode === 'uncontrolled' ? (
    <UncontrolledRegistrationForm onRegister={onRegister} />
  ) : (
    <ControlledRegistrationForm onRegister={onRegister} />
  );
}
