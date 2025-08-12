import { render, screen } from '@testing-library/react';
import { Suma } from './Example';

test('muestra la suma de 1 + 2 como 3', () => {
    render(<Suma a={1} b={2} />);
    expect(screen.getByText('3')).toBeInTheDocument();
});

test('muestra la suma de -1 + 1 como 0', () => {
    render(<Suma a={-1} b={1} />);
    expect(screen.getByText('0')).toBeInTheDocument();
});

test('muestra la suma de 0 + 0 como 0', () => {
    render(<Suma a={0} b={0} />);
    expect(screen.getByText('0')).toBeInTheDocument();
});


