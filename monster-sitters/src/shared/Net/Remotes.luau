--!strict
--[[
	Single source of truth for remote names and directions.

	S→C = server fires to client(s); C→S = client fires to server (validated);
	C→S fn = RemoteFunction invoked by the client (server returns a result
	table). The server never invokes a client (that can hang the server).
]]

local Remotes = {}

Remotes.Events = {
	DataSync = "DataSync", -- S→C  (view: table)
	Notify = "Notify", -- S→C  (text: string, kind: string)
	Knockback = "Knockback", -- S→C  (origin: Vector3, strength: number)
	Celebrate = "Celebrate", -- S→C all (babyId: number, kind: string, userId: number)
	ShiftResults = "ShiftResults", -- S→C  (results: table)
	DropItems = "DropItems", -- C→S  ()
	UpdateSettings = "UpdateSettings", -- C→S  (key: string, value: boolean)
}

Remotes.Functions = {
	BuyUpgrade = "BuyUpgrade", -- C→S fn (upgradeId: string) -> result
	ClaimDaily = "ClaimDaily", -- C→S fn () -> result
	RequestPurchase = "RequestPurchase", -- C→S fn (productKey: string) -> result
}

Remotes.FolderName = "Remotes"

-- Client-side accessor: waits for the server to create the folder.
function Remotes.get(name: string): any
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local folder = ReplicatedStorage:WaitForChild(Remotes.FolderName)
	return folder:WaitForChild(name)
end

return Remotes
