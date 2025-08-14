# Button Documentation

## Usage
```tsx
import { Button } from './Button';

<Button label="Click me" onClick={() => alert('Clicked!')} />
```

## Props
| Name    | Type       | Description               |
| ------- | ---------- | ------------------------- |
| label   | string     | Button text               |
| onClick | () => void | Click handler (optional)  |
| ...rest | any        | Other native button props |

## Example
```tsx
<Button label="Submit" onClick={handleSubmit} />
```
