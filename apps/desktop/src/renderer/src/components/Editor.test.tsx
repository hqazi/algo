// @vitest-environment jsdom
/** The editor highlights the attempt's language: Python, Rust and Go. */
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Editor } from './Editor';

afterEach(cleanup);

/** Words CodeMirror wrapped in a highlight span. */
function highlighted(container: HTMLElement): string[] {
  return [...container.querySelectorAll('.cm-line span')].map((s) => s.textContent ?? '');
}

describe('Editor highlighting', () => {
  it('highlights Rust', () => {
    const { container } = render(
      <Editor value={'fn main() { let x = 1; }'} docKey="a" onChange={() => {}} language="rust" />,
    );
    expect(highlighted(container)).toEqual(expect.arrayContaining(['fn', 'let', '1']));
  });

  it('highlights Go', () => {
    const { container } = render(
      <Editor value={'func main() { var x = 1 }'} docKey="a" onChange={() => {}} language="go" />,
    );
    expect(highlighted(container)).toEqual(expect.arrayContaining(['func', 'var', '1']));
  });

  it('follows a language switch', () => {
    const props = { value: 'fn f() {}', docKey: 'a', onChange: () => {} };
    const { container, rerender } = render(<Editor {...props} language="python" />);
    expect(highlighted(container)).not.toContain('fn');
    rerender(<Editor {...props} language="rust" />);
    expect(highlighted(container)).toContain('fn');
  });
});
