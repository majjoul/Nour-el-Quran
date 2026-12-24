function isSurahCachedOffline(surahId, reciterName) {
    const sid = Number(surahId);
    const rName = String(reciterName || (recitersList[currentReciterIndex]?.name || '')).trim();
    return offlineAudioMeta.some(
        item => Number(item.surahId) === sid && String(item.reciterName || '').trim() === rName
    );
}

async function toggleOfflineCacheCurrentSurah() {
    const surah = surahsList.find(s => s.id === Number(currentSurahId)) || surahsList[0];
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    const audioUrl = getSurahAudioUrl(surah.id, reciter);

    if (!('caches' in window)) {
        showAppNotice('المتصفح لا يدعم التخزين بدون نت');
        return;
    }

    try {
        const cache = await caches.open(OFFLINE_AUDIO_CACHE);

        if (isSurahCachedOffline(surah.id, reciter.name)) {
            await cache.delete(audioUrl);
            offlineAudioMeta = offlineAudioMeta.filter(
                item => !(Number(item.surahId) === surah.id && String(item.reciterName || '').trim() === reciter.name.trim())
            );
            persistOfflineMeta();
            showAppNotice(`تمت إزالة سورة ${surah.name} (${reciter.name}) من المحمّل`);
            return;
        }

        showAppNotice(`جاري تحميل سورة ${surah.name} بصوت ${reciter.name}...`);

        const resp = await fetch(audioUrl, { mode: 'cors', cache: 'no-store' });
        if (!resp || !resp.ok) {
            showAppNotice('تعذر تحميل ملف الصوت من المصدر');
            return;
        }

        // نأخذ blob كاملاً لضمان حفظ كامل الملف وليس جزءاً منه
        const audioBlob = await resp.blob();
        const fullResponse = new Response(audioBlob, {
            status: 200,
            statusText: 'OK',
            headers: {
                'Content-Type': audioBlob.type || 'audio/mpeg',
                'Content-Length': String(audioBlob.size)
            }
        });

        await cache.put(audioUrl, fullResponse);

        offlineAudioMeta = offlineAudioMeta.filter(
            item => !(Number(item.surahId) === surah.id && String(item.reciterName || '').trim() === reciter.name.trim())
        );
        offlineAudioMeta.unshift({
            surahId: surah.id,
            surahName: surah.name,
            reciterName: reciter.name,
            url: audioUrl,
            savedAt: Date.now()
        });

        persistOfflineMeta();
        showAppNotice(`تم حفظ سورة ${surah.name} بصوت ${reciter.name} للعمل بدون نت`);
    } catch (err) {
        console.error('Offline download error:', err);
        showAppNotice('تعذر تحميل التلاوة — قد يمنع المصدر التحميل المباشر');
    }
}

async function resolvePlayableSurahUrl(surahId, reciterObj) {
    const remoteUrl = getSurahAudioUrl(surahId, reciterObj);
    if ('caches' in window && isSurahCachedOffline(surahId, reciterObj?.name)) {
        try {
            const cache = await caches.open(OFFLINE_AUDIO_CACHE);
            const cachedResp = await cache.match(remoteUrl);
            if (cachedResp) {
                const blob = await cachedResp.blob();
                if (window._lastOfflineBlobUrl) {
                    URL.revokeObjectURL(window._lastOfflineBlobUrl);
                }
                const blobUrl = URL.createObjectURL(blob);
                window._lastOfflineBlobUrl = blobUrl;
                return blobUrl;
            }
        } catch (err) {
            console.error('Offline playback error:', err);
        }
    }
    return remoteUrl;
}
