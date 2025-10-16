/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err: any) {
    console.error('Caught by ErrorBoundary:', err);
  }

  render() {
    return this.state.hasError ? (
      <div style={{ color: 'red' }}>Something went wrong. Please refresh.</div>
    ) : (
      this.props.children
    );
  }
}
