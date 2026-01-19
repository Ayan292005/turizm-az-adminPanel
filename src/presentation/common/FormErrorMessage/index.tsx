import  { memo, ReactNode } from 'react';
type FormErrorMessageProps = {
  children: ReactNode;
};
function FormErrorMessage({ children }: FormErrorMessageProps) {
  return (
    <>
      <span>{children}</span>
    </>
  );
}

export default memo(FormErrorMessage);
