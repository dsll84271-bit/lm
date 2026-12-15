--!strict
--[[
	Tiny UI kit: palette, fonts and constructors with rounded corners,
	strokes and padding baked in, so every screen shares one look.

	Sizing rule: anything a thumb taps is at least 44 px tall before UIScale
	(Apple/Google minimum touch target guidance), and text never goes below
	14 px. UIScale is driven by Ui.attachScale.
]]

local Ui = {}

Ui.Colors = {
	Ink = Color3.fromRGB(52, 40, 70),
	InkSoft = Color3.fromRGB(110, 96, 130),
	Paper = Color3.fromRGB(255, 250, 240),
	PaperDim = Color3.fromRGB(242, 232, 220),
	Panel = Color3.fromRGB(255, 244, 228),
	Pink = Color3.fromRGB(255, 120, 170),
	Mint = Color3.fromRGB(90, 205, 150),
	Sky = Color3.fromRGB(90, 170, 255),
	Sun = Color3.fromRGB(255, 200, 70),
	Coral = Color3.fromRGB(255, 110, 90),
	Grape = Color3.fromRGB(150, 110, 230),
	Shade = Color3.fromRGB(20, 14, 30),
	Disabled = Color3.fromRGB(190, 182, 196),
}

Ui.Font = Enum.Font.FredokaOne
Ui.BodyFont = Enum.Font.GothamMedium

type Props = { [string]: any }

local function apply(inst: Instance, props: Props?)
	if not props then
		return
	end
	local parent = props.Parent
	for key, value in props do
		if key ~= "Parent" and key ~= "Children" then
			(inst :: any)[key] = value
		end
	end
	if props.Children then
		for _, child in props.Children do
			child.Parent = inst
		end
	end
	if parent then
		inst.Parent = parent
	end
end

function Ui.new(className: string, props: Props?): any
	local inst = Instance.new(className)
	apply(inst, props)
	return inst
end

function Ui.corner(parent: Instance, radius: number?): UICorner
	return Ui.new("UICorner", { CornerRadius = UDim.new(0, radius or 12), Parent = parent })
end

function Ui.stroke(parent: Instance, color: Color3?, thickness: number?): UIStroke
	return Ui.new("UIStroke", {
		Color = color or Ui.Colors.Ink,
		Thickness = thickness or 3,
		ApplyStrokeMode = Enum.ApplyStrokeMode.Border,
		Parent = parent,
	})
end

function Ui.padding(parent: Instance, px: number)
	Ui.new("UIPadding", {
		PaddingTop = UDim.new(0, px),
		PaddingBottom = UDim.new(0, px),
		PaddingLeft = UDim.new(0, px),
		PaddingRight = UDim.new(0, px),
		Parent = parent,
	})
end

function Ui.frame(props: Props): Frame
	local f = Ui.new("Frame", {
		BackgroundColor3 = Ui.Colors.Paper,
		BorderSizePixel = 0,
	})
	apply(f, props)
	return f
end

function Ui.card(props: Props): Frame
	local f = Ui.frame(props)
	Ui.corner(f, 14)
	Ui.stroke(f, Ui.Colors.Ink, 3)
	return f
end

function Ui.label(props: Props): TextLabel
	local l = Ui.new("TextLabel", {
		BackgroundTransparency = 1,
		Font = Ui.Font,
		TextColor3 = Ui.Colors.Ink,
		TextSize = 20,
		TextWrapped = true,
		RichText = false,
		Text = "",
	})
	apply(l, props)
	return l
end

function Ui.button(props: Props): TextButton
	local b = Ui.new("TextButton", {
		AutoButtonColor = true,
		BackgroundColor3 = Ui.Colors.Mint,
		Font = Ui.Font,
		TextColor3 = Color3.new(1, 1, 1),
		TextSize = 20,
		Text = "",
		Size = UDim2.fromOffset(120, 44),
		Selectable = true,
	})
	apply(b, props)
	Ui.corner(b, 12)
	local stroke = Ui.stroke(b, Ui.Colors.Ink, 3)
	stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	-- Readable white text on every button colour.
	Ui.new("UIStroke", {
		Color = Ui.Colors.Ink,
		Thickness = 1.5,
		ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual,
		Parent = b,
	})
	return b
end

function Ui.bar(props: Props, fillColor: Color3): (Frame, Frame)
	local track = Ui.frame({
		BackgroundColor3 = Ui.Colors.PaperDim,
		Size = UDim2.fromOffset(200, 14),
	})
	apply(track, props)
	Ui.corner(track, 7)
	Ui.stroke(track, Ui.Colors.Ink, 2)
	local fill = Ui.frame({
		Name = "Fill",
		BackgroundColor3 = fillColor,
		Size = UDim2.fromScale(0, 1),
		Parent = track,
	})
	Ui.corner(fill, 7)
	return track, fill
end

function Ui.formatNumber(n: number): string
	local s = tostring(math.floor(n))
	local formatted = s:reverse():gsub("(%d%d%d)", "%1,"):reverse()
	if formatted:sub(1, 1) == "," then
		formatted = formatted:sub(2)
	end
	return formatted
end

function Ui.formatTime(seconds: number): string
	seconds = math.max(0, math.ceil(seconds))
	return string.format("%d:%02d", seconds // 60, seconds % 60)
end

--[[
	Scales a ScreenGui for the viewport: phones get a readable minimum and big
	monitors do not get a postage-stamp HUD.
]]
function Ui.attachScale(screenGui: ScreenGui, camera: Camera): UIScale
	local scale = Ui.new("UIScale", { Parent = screenGui })
	local UserInputService = game:GetService("UserInputService")
	local function update()
		local vp = camera.ViewportSize
		local s = math.min(vp.X / 1280, vp.Y / 720)
		if UserInputService.TouchEnabled and not UserInputService.KeyboardEnabled then
			s *= 1.15
		end
		scale.Scale = math.clamp(s, 0.62, 1.3)
	end
	camera:GetPropertyChangedSignal("ViewportSize"):Connect(update)
	update()
	return scale
end

return Ui
