/**
 * פונקציה פנימית המזריקה אפקט שמע רובוטי מובנית ישירות לרמקול ללא שגיאות סימולטור
 */
function playInternalRobotVoice(waveShape: number, startFreq: number, endFreq: number, startVol: number, endVol: number, duration: number): void {
    let soundString = music.createSoundEffect(
        waveShape as any, // 1 = משולש, 2 = ריבוע, 3 = שן מסור, 4 = רעש
        startFreq,
        endFreq,
        startVol,
        endVol,
        duration,
        0 as any, // SoundExpressionEffect.None
        0 as any  // InterpolationCurve.Linear
    );

    // תיקון סופי: שימוש ב-playSoundEffect שמקבל מחרוזת בצורה טבעית
    music.playSoundEffect(soundString, 1 as any); // 1 = UntilDone
}
