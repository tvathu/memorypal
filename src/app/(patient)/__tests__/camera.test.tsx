// __tests__/camera.test.tsx
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CameraScreen from '../camera';
import { Alert } from 'react-native';

jest.mock('expo-camera', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Camera: (props: any) => <View testID={props.testID}>{props.children}</View>,
    useCameraPermissions: () => [{ status: 'granted' }, () => { }],
    CameraType: { back: 'back' },
  };
});

jest.spyOn(Alert, 'alert');

describe('CameraScreen', () => {
  it('renders camera preview and captures photo', async () => {
    const { getByTestId, getByText } = render(<CameraScreen />);

    // Verify preview exists
    expect(getByTestId('camera-preview')).toBeTruthy();

    // Simulate capture button press
    fireEvent.press(getByText('Capture'));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Person identified');
    });
  });
});


