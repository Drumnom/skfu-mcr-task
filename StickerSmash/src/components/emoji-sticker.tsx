import { Image } from 'expo-image';
import { View } from 'react-native';

type Props = { source: number; width: number; height: number };

export default function EmojiSticker({ source, width, height }: Props) {
  const size = 40;
  return (
    <View testID="sticker" style={{
      position: 'absolute', left: (width - size) / 2, top: (height - size) / 2,
      width: size, height: size,
    }}>
      <Image source={source} style={{ flex: 1 }} contentFit="contain" />
    </View>
  );
}
