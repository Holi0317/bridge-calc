import * as React from "react";
import { Ouch } from "./ouch";

interface IErrorBoundaryProps {
  children: React.ReactNode;
}
interface IErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<IErrorBoundaryProps> {
  public state: IErrorBoundaryState = {
    error: null,
  };

  public componentDidCatch(err: Error) {
    console.error(err);
    this.setState(() => ({
      error: err,
    }));
  }

  public render() {
    const { error } = this.state;
    if (error) {
      return <Ouch error={error} />;
    }
    return this.props.children;
  }
}
