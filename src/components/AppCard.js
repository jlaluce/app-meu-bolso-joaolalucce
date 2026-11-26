import { View } from 'react-native';

export default function AppCard({ children, style, ...props }) {
  return <View style={style} {...props}>{children}</View>;
}
