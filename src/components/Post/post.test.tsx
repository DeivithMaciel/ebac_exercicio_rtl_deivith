import { render, screen } from '@testing-library/react';
import Post from '.';

describe('Test do index da pasta Post', () => {
    it('renderizar corretamente a string', () => {
        render(
            <Post imageUrl="https://via.placeholder.com/200x200">
                qualquer coisa
            </Post>
        )
        expect(screen.getByText('qualquer coisa')).toBeInTheDocument();
    })
})