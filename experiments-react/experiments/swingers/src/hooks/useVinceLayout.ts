import { useMemo } from 'react';

export const useVinceLayout = (
  screenW: number,
  screenH: number
) => {
  const defaultW = 548;
  const defaultH = 1200;

  return useMemo(() => {
    let scale = screenH / defaultH; //screenH > defaultH ? screenH / defaultH : 1;
    if (scale < 0.75) scale = 0.75;
    const width = defaultW * scale;
    const height = defaultH * scale;

    const obj = {
      scale,
      width: (scale > 1 ? defaultW * scale : defaultW) + 100,
      height: height,
      marginLeft: width > defaultW ? (defaultW - width) / 2 : (width - defaultW) / 2, // screenW / 3 - (width / 3) * 2,
      //marginTop: (defaultH - height) //height < defaultH ? (defaultH - height) * scale :  height - defaultH //) / 2,
      top: height >= screenH ? '20px' : 'unset',
      bottom: height < screenH ? '-10px' : 'unset',
    };

    return obj;
  }, [screenH]);
}
