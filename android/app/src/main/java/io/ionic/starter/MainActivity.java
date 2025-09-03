package io.ionic.starter;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
+       registerPlugin(EchoPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
