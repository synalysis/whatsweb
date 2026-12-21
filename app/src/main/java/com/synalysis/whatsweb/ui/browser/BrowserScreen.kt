package com.synalysis.whatsweb.ui.browser

import android.Manifest
import android.content.ClipData
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.WebStorage
import android.webkit.WebView
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.ClipEntry
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import com.synalysis.whatsweb.R
import com.synalysis.whatsweb.prefs.UserPreferences
import com.synalysis.whatsweb.ui.AppState
import com.synalysis.whatsweb.ui.WebSlot
import com.synalysis.whatsweb.web.LinkRouter
import com.synalysis.whatsweb.web.PageCommands
import com.synalysis.whatsweb.web.WebHost
import com.synalysis.whatsweb.web.createCompanionPage
import kotlinx.coroutines.launch

@Composable
fun BrowserScreen(
    prefs: UserPreferences,
    state: AppState,
    host: WebHost,
    webSlot: WebSlot,
    savedState: Bundle?,
    snackbarHostState: SnackbarHostState,
    onOpenSettings: () -> Unit,
    onLeave: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val scope = androidx.compose.runtime.rememberCoroutineScope()
    val pageColor = MaterialTheme.colorScheme.background.toArgb()
    var webMissing by remember { mutableStateOf(false) }
    var hintDismissed by remember { mutableStateOf(false) }
    val clipboard = LocalClipboard.current
    val copiedMessage = stringResource(R.string.share_copied)
    val context = LocalContext.current
    val callAudio = remember { CallAudio(context) }
    val connectPermission = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission(),
    ) { granted ->
        callAudio.onBluetoothResult(granted)
    }
    SideEffect {
        callAudio.requestBluetooth = {
            if (Build.VERSION.SDK_INT >= 31) {
                connectPermission.launch(Manifest.permission.BLUETOOTH_CONNECT)
            } else {
                callAudio.onBluetoothResult(true)
            }
        }
    }
    DisposableEffect(state.onCall) {
        callAudio.setActive(state.onCall)
        onDispose { callAudio.setActive(false) }
    }

    LaunchedEffect(state.linked) {
        if (state.linked == true) hintDismissed = false
    }
    LaunchedEffect(state.pendingUrl) {
        val url = state.pendingUrl ?: return@LaunchedEffect
        state.pendingUrl = null
        webSlot.page?.loadUrl(url)
    }
    LaunchedEffect(prefs.phoneLayout) {
        webSlot.page?.runScript(PageCommands.setPhone(prefs.phoneLayout))
    }
    LaunchedEffect(prefs.hideAi) {
        webSlot.page?.runScript(PageCommands.setHideAi(prefs.hideAi))
    }
    LaunchedEffect(state.notice) {
        val message = state.notice ?: return@LaunchedEffect
        state.notice = null
        snackbarHostState.showSnackbar(message)
    }
    BackHandler {
        val page = webSlot.page
        if (page == null) {
            onLeave()
            return@BackHandler
        }
        page.goBack { handled ->
            if (!handled) onLeave()
        }
    }

    Scaffold(
        modifier = modifier,
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets.systemBars.union(WindowInsets.ime),
        snackbarHost = { SnackbarHost(snackbarHostState) },
    ) { padding ->
        Column(
            modifier = Modifier
                .padding(padding)
                .fillMaxSize(),
        ) {
            if (state.progress in 1..99) {
                LinearProgressIndicator(
                    progress = { state.progress / 100f },
                    modifier = Modifier.fillMaxWidth(),
                )
            }
            if (state.linked == false && !hintDismissed) {
                Surface(color = MaterialTheme.colorScheme.primaryContainer) {
                    Row(
                        modifier = Modifier.padding(start = 16.dp, end = 4.dp, top = 8.dp, bottom = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            stringResource(R.string.link_hint),
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onPrimaryContainer,
                            modifier = Modifier.weight(1f),
                        )
                        TextButton(onClick = { hintDismissed = true }) {
                            Text(stringResource(R.string.link_hint_dismiss))
                        }
                    }
                }
            }
            if (state.sharedText != null) {
                Surface(color = MaterialTheme.colorScheme.surfaceVariant) {
                    Row(
                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            stringResource(R.string.share_ready),
                            style = MaterialTheme.typography.bodyMedium,
                            modifier = Modifier.weight(1f),
                        )
                        TextButton(
                            onClick = {
                                val text = state.sharedText.orEmpty()
                                state.sharedText = null
                                scope.launch {
                                    clipboard.setClipEntry(
                                        ClipEntry(ClipData.newPlainText("plain text", text)),
                                    )
                                    snackbarHostState.showSnackbar(copiedMessage)
                                }
                            },
                        ) {
                            Text(stringResource(R.string.share_copy))
                        }
                        TextButton(onClick = { state.sharedText = null }) {
                            Text(stringResource(R.string.share_dismiss))
                        }
                    }
                }
            }
            Box(Modifier.weight(1f).fillMaxWidth()) {
                if (webMissing || state.rendererGone) {
                    MessagePane(
                        text = stringResource(
                            if (webMissing) R.string.error_webview_missing else R.string.error_page_stopped,
                        ),
                        action = if (state.rendererGone && !webMissing) {
                            stringResource(R.string.error_retry)
                        } else {
                            null
                        },
                        onAction = { state.rendererGone = false },
                    )
                } else {
                    AndroidView(
                        modifier = Modifier.fillMaxSize(),
                        factory = { context ->
                            val existing = webSlot.page
                            if (existing != null) {
                                (existing.view.parent as? ViewGroup)?.removeView(existing.view)
                                existing.view
                            } else {
                                try {
                                    createCompanionPage(
                                        context = context,
                                        state = state,
                                        host = host,
                                        slot = webSlot,
                                        phoneLayout = { prefs.phoneLayout },
                                        quietFrame = { true },
                                        hideAi = { prefs.hideAi },
                                        textZoom = prefs.textZoom,
                                    ).also { created ->
                                        created.setBackgroundColor(pageColor)
                                        val restored = savedState?.let { created.restoreState(it) } == true
                                        val pending = state.pendingUrl
                                        state.pendingUrl = null
                                        when {
                                            pending != null -> created.loadUrl(pending)
                                            !restored -> created.loadUrl(LinkRouter.HOME)
                                        }
                                    }.view
                                } catch (_: Exception) {
                                    Handler(Looper.getMainLooper()).post {
                                        webMissing = true
                                    }
                                    android.view.View(context)
                                }
                            }
                        },
                        update = {
                            webSlot.page?.setTextZoom(prefs.textZoom)
                        },
                        onRelease = { released ->
                            webSlot.detach(released)
                        },
                    )
                    if (state.mainFrameError) {
                        MessagePane(
                            text = stringResource(R.string.error_offline),
                            action = stringResource(R.string.error_retry),
                            onAction = {
                                state.mainFrameError = false
                                webSlot.page?.loadUrl(LinkRouter.HOME)
                            },
                        )
                    }
                    if (prefs.phoneLayout && state.pane == "chat" && !state.infoOpen) {
                        IconButton(
                            onClick = {
                                webSlot.page?.goBack { }
                            },
                            modifier = Modifier
                                .align(Alignment.TopStart)
                                .padding(top = 8.dp),
                        ) {
                            Icon(
                                Icons.AutoMirrored.Filled.ArrowBack,
                                stringResource(R.string.cd_back),
                            )
                        }
                    }
                }
                if (!state.statusComposer) {
                    Surface(
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(
                                top = (8f + (prefs.textZoom - 100) * 0.33f).dp,
                                end = 4.dp,
                            ),
                        shape = CircleShape,
                        color = MaterialTheme.colorScheme.surface.copy(alpha = 0.94f),
                        shadowElevation = 1.dp,
                    ) {
                        IconButton(onClick = onOpenSettings) {
                            Icon(
                                Icons.Filled.Settings,
                                stringResource(R.string.cd_settings),
                                modifier = Modifier.size((24f * prefs.textZoom / 100f).dp),
                            )
                        }
                    }
                }
                if (state.onCall) {
                    CallSoundButton(
                        audio = callAudio,
                        modifier = Modifier
                            .align(Alignment.TopCenter)
                            .padding(top = 8.dp),
                    )
                }
            }
        }
    }
}

@Composable
private fun MessagePane(
    text: String,
    action: String?,
    onAction: () -> Unit,
) {
    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background,
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = androidx.compose.foundation.layout.Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Text(text, style = MaterialTheme.typography.bodyLarge)
            if (action != null) {
                Button(
                    onClick = onAction,
                    modifier = Modifier.padding(top = 16.dp),
                ) {
                    Text(action)
                }
            }
        }
    }
}

internal fun clearWebViewSession(view: WebView?, onDone: (() -> Unit)? = null) {
    val main = Handler(Looper.getMainLooper())
    CookieManager.getInstance().removeAllCookies {
        main.post {
            CookieManager.getInstance().flush()
            WebStorage.getInstance().deleteAllData()
            if (view != null) {
                try {
                    view.clearCache(true)
                    view.clearHistory()
                    // A restart follows onDone. Loading home here can recreate the
                    // profile directory after the next process has deleted it.
                    if (onDone == null) view.loadUrl(LinkRouter.HOME)
                } catch (_: Exception) {
                }
            }
            onDone?.invoke()
        }
    }
}
