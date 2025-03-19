import React from 'react';
import { Avatar } from '@zonofi/shared';
import './test-stack.scss';
/* eslint-disable-next-line */
export interface TestStackProps {}

export function TestStack(props: TestStackProps) {
  return (
    <div className="test">
      <h1>Welcome to TestStack!</h1>
      <Avatar title="sdkalfj" />
    </div>
  );
}

export default TestStack;
