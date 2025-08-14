import { Counter } from './Counter';
import { Provider } from 'react-redux';
import { store } from '../../store/store';

export default {
    title: 'Design System/Counter',
    component: Counter,
    tags: ['autodocs'],
};

export const Default = {
    render: () => (
        <Provider store={store}>
            <Counter />
        </Provider>
    ),
};
