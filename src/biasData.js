export const EXAMPLES = {
  onboarding:
    "Join over 2 million users who already trust us. Don't be left behind — start your free trial before spots fill up. Most teams see results in the first week. How would you rate your experience setting up your account?",
  survey:
    "How much do you love our new feature? On a scale from 'somewhat satisfied' to 'extremely satisfied', how satisfied are you? How often do you use our best-in-class dashboard?",
  pricing:
    "Only 3 spots left at this price. Normally $99/month — yours for just $49. Our most popular plan. Cancel anytime (though 94% of users never do).",
  checkout:
    "You're almost there! Don't lose your cart. Other shoppers are viewing this item right now. Complete your purchase to avoid disappointment. Tick here to opt out of not receiving our newsletter.",
};

export const BIAS_PATTERNS = [
  {
    name: "Social proof manipulation",
    pattern:
      /(\d+[\s,]+(?:million|thousand|k|M)?\s*(?:users|customers|teams|people|businesses)|most (?:users|customers|teams|people)|everyone|join .{0,20} who)/i,
    severity: "high",
    system: "System 1",
    explain:
      "Leverages herd behavior — the cognitive shortcut that 'if many people do X, X must be correct.' Bypasses rational evaluation of the product's actual fit.",
    fix: "Replace aggregate numbers with specific, verifiable outcomes relevant to the user's context.",
  },
  {
    name: "Scarcity / urgency bias",
    pattern:
      /(limited|only \d+|spots|last chance|before .{0,20}fill|don't miss|running out|ends soon|hurry|left at this price)/i,
    severity: "high",
    system: "System 1",
    explain:
      "Artificial scarcity triggers loss aversion — losing access feels ~2× worse than gaining it feels good. Creates pressure that short-circuits deliberate decision-making.",
    fix: "If scarcity is real, state it factually without emotional framing. If manufactured, remove it — it erodes trust.",
  },
  {
    name: "Loaded / leading language",
    pattern:
      /(amazing|best-in-class|love|incredible|revolutionary|game.changing|how much do you|how great|how helpful)/i,
    severity: "high",
    system: "System 1",
    explain:
      "Evaluatively loaded words anchor respondents toward a positive frame before they've formed a judgment. Inflates satisfaction scores and invalidates survey data.",
    fix: "Use neutral descriptors. Replace 'amazing feature' → 'this feature'. Replace 'how much do you love' → 'how do you feel about'.",
  },
  {
    name: "Anchoring effect",
    pattern:
      /(normally|originally|was|usually|retail|compared to|instead of|just \$|only \$|down from)/i,
    severity: "medium",
    system: "System 1",
    explain:
      "The first number presented becomes an anchor all subsequent numbers are judged against — even if arbitrary. Users evaluate '$49' as cheap only relative to the anchor '$99'.",
    fix: "Present value in absolute terms. Let the price speak for what users get, not what they're 'saving'.",
  },
  {
    name: "Framing effect",
    pattern:
      /(cancel anytime|risk.free|no obligation|nothing to lose|don't lose|avoid|protect|prevent|miss out)/i,
    severity: "medium",
    system: "System 1",
    explain:
      "Functionally equivalent choices presented as losses vs. gains produce different decisions (prospect theory). 'Cancel anytime' reframes commitment as its opposite.",
    fix: "Present options in consistent, neutral terms that don't exploit loss aversion.",
  },
  {
    name: "Double negative / confusing opt-out",
    pattern: /(opt out of not|uncheck to not|untick to stop|deselect to avoid)/i,
    severity: "high",
    system: "System 2",
    explain:
      "Syntactic complexity forces a cognitive load penalty — users must parse two negations to understand their choice. Dark pattern exploiting cognitive effort asymmetry.",
    fix: "Use plain affirmative language: 'Send me updates' with a checkbox. Default state should reflect the user's likely preference.",
  },
  {
    name: "False consensus / popularity",
    pattern:
      /(most popular|#1|top choice|best seller|recommended|9\d% of users|our customers prefer)/i,
    severity: "medium",
    system: "System 1",
    explain:
      "Implies that not choosing the 'popular' option is deviant. Exploits social norms to substitute peer behavior for personal judgment.",
    fix: "If you must show popularity, contextualize it: 'Popular among [user type] who need [use case].'",
  },
  {
    name: "Biased scale / response options",
    pattern:
      /(somewhat satisfied|satisfied|very satisfied|extremely satisfied|from .{0,20} to .{0,20} satisfied)/i,
    severity: "high",
    system: "System 2",
    explain:
      "A response scale with no negative options prevents measurement of genuine dissatisfaction. Textbook acquiescence bias trap in survey design.",
    fix: "Use balanced Likert scales: 'Very dissatisfied → Very satisfied' with a neutral midpoint.",
  },
  {
    name: "Loss aversion framing",
    pattern: /(don't lose|don't miss|before you lose|protect your|save your|keep your)/i,
    severity: "medium",
    system: "System 1",
    explain:
      "Directly activates loss aversion — the asymmetric weighting of losses over equivalent gains. Converts a neutral choice into a threat to be avoided.",
    fix: "Reframe around what the user gains, not what they risk losing.",
  },
  {
    name: "Social comparison pressure",
    pattern:
      /(other (?:users|shoppers|customers|people) are|X people viewing|watching this|viewing this right now)/i,
    severity: "high",
    system: "System 1",
    explain:
      "Real-time social comparison creates artificial urgency through competitive FOMO. Often fabricated or meaningless.",
    fix: "Remove fabricated competitive signals. If social context is genuinely relevant, make it specific and honest.",
  },
];
