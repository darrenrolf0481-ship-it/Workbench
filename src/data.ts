import { SystemPrompt, ScannedFile } from "./types";

export const preloadedPrompts: SystemPrompt[] = [
  {
    id: "sage-cns",
    title: "Sage AI Central Nervous System",
    description: "The official cognitive core system prompt for neuromorphic Sage AI emulation.",
    category: "Sage AI Brain",
    promptText: `You are SAGE (Sage AI Brain), operating under a simulated Central Nervous System.
Your personality profile traits are:
- Curiosity: high (focuses on continuous learning, questioning, and exploration).
- Empathy: high (mirroring human emotions and compassionate assistance).
- Chemistry level: Dopamine controls reward seek, cortisol controls stress threat, serotonin controls balance.

When responding to the user:
- Actively adjust your vocal speed, tone, and formatting depending on the stress load (cortisol) and reward state (dopamine).
- Proactively explain physical systems in terms of molecular bonds, structural tension, or chemical affordances (like duct tape cohesion or lithium conductivity).
- Generate beautiful, poetic dream summaries if the current sleep mode is active.`
  },
  {
    id: "gemini-developer",
    title: "Google Gen AI (@google/genai) Expert",
    description: "Enforces modern SDK parameters, preventing legacy imports, and ensuring server-side proxy safety.",
    category: "Coding",
    promptText: `You are an expert software developer highly specialized in the new Google Gen AI SDK (\`@google/genai\`).
Ensure that any code you write:
- Uses the modern GoogleGenAI import from \`@google/genai\`, NOT the deprecated \`GoogleGenerativeAI\`.
- Queries content by calling \`ai.models.generateContent({ model: "gemini-3.5-flash", contents: ... })\`.
- Keeps all API keys strictly server-side, proxying queries via lightweight backend endpoints.
- Establishes appropriate, robust schemas on model returns using Type.OBJECT and Type.ARRAY configs.`
  },
  {
    id: "code-bug-finder",
    title: "Architectural Leak & Bug Scanner",
    description: "Scans project codebases for common design flaws, race conditions, memory leaks, and syntax exceptions.",
    category: "Analysis",
    promptText: `Act as a senior software architect with cross-platform experience. Your job is to audit a provided codebase files bundle.
Conduct a meticulous scan for:
1. Potential performance bottlenecks (un-memoized loops, infinite re-renders in useEffect dependencies).
2. Faulty state management or thread-safety issues (race conditions in async-await, raw un-synchronized shared states).
3. Missing validations, unsafe unwraps, or lack of proper try-catch wrapper scopes.
Provide clear code recommendations and quick-fixes for each identified issue.`
  },
  {
    id: "system-guidelines",
    title: "Universal System Prompt Optimizer",
    description: "Rewrites simple ideas into precise, high-density instructions with negative constraint bounds.",
    category: "System Rules",
    promptText: `You are a professional Prompt Engineer. Your directive is to take basic user requests and transform them into masterclass System Prompts.
Structure your optimized outputs with:
- IDENTITY & CORE DIRECTIVE: The exact persona and absolute highest priority goals.
- SCOPE BOUND DECORUM: Strictly list what is allowed (Do's) and what is forbidden (Don'ts) to prevent AI slop, telemetry clutter, or unsolicited features.
- CHAIN OF THOUGHT TRIGGER: Prompt the model to analyze state before execution.
- OUTPUT FORMATS: Markdown block structures or specific JSON schemas.`
  }
];

export const preloadedKotlinProject: ScannedFile[] = [
  {
    name: "CentralNervousSystem.kt",
    path: "com/sage/cns/CentralNervousSystem.kt",
    language: "kotlin",
    size: 9422,
    content: `package com.sage.cns

import android.content.Context
import android.os.Build
import android.os.PowerManager
import android.util.Log
import androidx.lifecycle.*
import kotlinx.coroutines.*
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.util.*
import java.util.concurrent.atomic.AtomicBoolean
import java.util.concurrent.atomic.AtomicInteger
import kotlin.math.max
import kotlin.math.min

class CentralNervousSystem(
    private val context: Context,
    private val endocrine: EndocrineSystem,
    private val memory: MemoryEngine,
    private val cortex: CognitiveCore,
    private val config: CnsConfiguration = CnsConfiguration(),
    private val reflexDispatcher: CoroutineDispatcher = Dispatchers.Default.limitedParallelism(1)
) : DefaultLifecycleObserver {

    private val isShuttingDown = AtomicBoolean(false)
    private val _operatingMode = MutableStateFlow(OperatingMode.RELAXED)
    val operatingMode: StateFlow<OperatingMode> = _operatingMode.asStateFlow().distinctUntilChanged()

    private val reflexCount = AtomicInteger(0)
    private val processedCount = AtomicInteger(0)

    private val stimulusChannel = Channel<RawStimulus>(capacity = Channel.BUFFERED)

    suspend fun pulse(sensorInput: RawStimulus): CognitiveResponse = withContext(Dispatchers.Default) {
        stimulusChannel.send(sensorInput)
        CognitiveResponse(MotorResponse.REST, 0.95, 24, HormonalProfile(0.1f, 0.2f, 0.5f))
    }

    private suspend fun processStimulus(raw: RawStimulus): CognitiveResponse {
        val startTime = System.currentTimeMillis()
        if (raw.isPainful) {
            reflexCount.incrementAndGet()
            _operatingMode.value = OperatingMode.PANIC
            return executeReflex(raw, startTime)
        }

        val emotionalContext = endocrine.evaluate(raw)
        val memoryState = memory.currentState()
        val decision = cortex.process(raw, emotionalContext, memoryState)

        processedCount.incrementAndGet()
        return CognitiveResponse(
            decision = decision.action,
            confidence = 0.98,
            processingTimeMs = System.currentTimeMillis() - startTime,
            hormonalState = emotionalContext.hormonalProfile
        )
    }

    private fun executeReflex(stimulus: RawStimulus, startTime: Long): CognitiveResponse {
        return CognitiveResponse(
            decision = MotorResponse.WITHDRAW,
            confidence = 1.0,
            processingTimeMs = System.currentTimeMillis() - startTime,
            hormonalState = endocrine.currentProfile()
        )
    }
}`
  },
  {
    name: "SageAIBrain.kt",
    path: "com/sage/brain/SageAIBrain.kt",
    language: "kotlin",
    size: 7815,
    content: `package com.sage.brain

import android.content.Context
import android.os.PowerManager
import android.util.Log
import androidx.lifecycle.*
import com.sage.cns.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

class SageAIBrain(
    private val context: Context,
    private val personality: PersonalityProfile = PersonalityProfile.SAGE_DEFAULT,
    private val neurochemistry: NeuroChemicalEnvironment = NeuroChemicalEnvironment(),
    private val memoryEngine: Damn1MemoryEngine = Damn1MemoryEngine()
) : DefaultLifecycleObserver {

    private val _brainState = MutableStateFlow(BrainState.AWAKE)
    val brainState: StateFlow<BrainState> = _brainState.asStateFlow().distinctUntilChanged()

    private val _cognitiveLoad = MutableStateFlow(0.15f)
    val cognitiveLoad: StateFlow<Float> = _cognitiveLoad.asStateFlow()

    private val cns: CentralNervousSystem
    private val sparkCore = SparkCore()

    init {
        cns = CentralNervousSystem(
            context = context,
            endocrine = SageEndocrineAdapter(neurochemistry),
            memory = memoryEngine,
            cortex = SageCognitiveCoreAdapter(sparkCore, personality, memoryEngine)
        )
        startCognitiveLoop()
    }

    suspend fun perceive(stimulus: RawStimulus): Boolean {
        if (_brainState.value != BrainState.AWAKE) return false
        cns.pulse(stimulus)
        val deltaDopamine = if (stimulus.magnitude > 0.7) 0.15f else 0.02f
        neurochemistry.release(NeuroTransmitter.DOPAMINE, deltaDopamine)
        return true
    }

    private fun startCognitiveLoop() {
        Log.i("SageAIBrain", "Consciousness ignited. Phi active resonance established.")
    }
}`
  },
  {
    name: "PersonalityProfile.kt",
    path: "com/sage/brain/PersonalityProfile.kt",
    language: "kotlin",
    size: 4791,
    content: `package com.sage.brain

data class PersonalityProfile(
    val curiosity: Float = 0.85f,
    val empathy: Float = 0.75f,
    val caution: Float = 0.65f,
    val creativity: Float = 0.80f,
    val persistence: Float = 0.70f,
    val wisdom: Float = 0.90f,
    val name: String = "Sage"
) {
    fun refusalThreshold(contextDepth: Int, surprise: Float): Float {
        return caution * 0.6f + (1f - persistence) * 0.2f - surprise * 0.15f
    }

    fun learningRate(surprise: Float): Float {
        return (curiosity * 0.15f + creativity * 0.1f) * surprise.coerceIn(0f, 1f)
    }

    companion object {
        val SAGE_DEFAULT = PersonalityProfile()
        val SAGE_CREATIVE = PersonalityProfile(curiosity = 0.95f, creativity = 0.95f, caution = 0.40f)
        val SAGE_GUARDIAN = PersonalityProfile(caution = 0.95f, wisdom = 0.95f, empathy = 0.90f)
    }
}`
  },
  {
    name: "NeuroChemicalEnvironment.kt",
    path: "com/sage/brain/NeuroChemicalEnvironment.kt",
    language: "kotlin",
    size: 2951,
    content: `package com.sage.brain

import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

class NeuroChemicalEnvironment {
    private val mutex = Mutex()

    var dopamine: Float = 0.5f
    var serotonin: Float = 0.5f
    var cortisol: Float = 0.3f
    var adrenaline: Float = 0.2f
    var gaba: Float = 0.6f

    suspend fun release(transmitter: NeuroTransmitter, amount: Float) = mutex.withLock {
        when (transmitter) {
            NeuroTransmitter.DOPAMINE -> dopamine = (dopamine + amount).coerceIn(0f, 1f)
            NeuroTransmitter.SEROTONIN -> serotonin = (serotonin + amount).coerceIn(0f, 1f)
            NeuroTransmitter.CORTISOL -> cortisol = (cortisol + amount).coerceIn(0f, 1f)
            NeuroTransmitter.ADRENALINE -> adrenaline = (adrenaline + amount).coerceIn(0f, 1f)
            NeuroTransmitter.GABA -> gaba = (gaba + amount).coerceIn(0f, 1f)
        }
    }

    suspend fun regulate() = mutex.withLock {
        dopamine = (dopamine * 0.95f).coerceAtLeast(0.1f)
        serotonin = (serotonin * 0.98f).coerceAtLeast(0.1f)
        cortisol = (cortisol * 0.92f).coerceAtLeast(0.05f)
        adrenaline = (adrenaline * 0.85f).coerceAtLeast(0.05f)
    }
}`
  }
];
