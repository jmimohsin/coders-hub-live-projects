"""An offline vote model and an opt-in, single-server Discord bot."""
import argparse
import asyncio
import os


class Ballot:
    def __init__(self):
        self.votes = {}
        self.closed = False

    def record(self, user_id, choice):
        if self.closed:
            raise ValueError("Poll closed")
        if choice not in ("Yes", "No"):
            raise ValueError("Choose Yes or No")
        self.votes[user_id] = choice
        return self.summary()

    def summary(self):
        yes = sum(value == "Yes" for value in self.votes.values())
        return f"Yes {yes} | No {len(self.votes) - yes}"


def make_client(guild_id):
    import discord
    from discord import app_commands

    guild = discord.Object(id=guild_id)

    class Poll(discord.ui.View):
        def __init__(self, question):
            super().__init__(timeout=60)
            self.question = question
            self.ballot = Ballot()
            self.lock = asyncio.Lock()

        async def vote(self, interaction, choice):
            await interaction.response.defer()
            async with self.lock:
                if self.ballot.closed:
                    return
                totals = self.ballot.record(interaction.user.id, choice)
                await interaction.edit_original_response(
                    content=f"{self.question}\n{totals}", view=self)

        @discord.ui.button(label="Yes", style=discord.ButtonStyle.success)
        async def yes(self, interaction, button):
            await self.vote(interaction, "Yes")

        @discord.ui.button(label="No", style=discord.ButtonStyle.secondary)
        async def no(self, interaction, button):
            await self.vote(interaction, "No")

        async def on_timeout(self):
            async with self.lock:
                self.ballot.closed = True
                try:
                    await self.message.edit(
                        content=f"{self.question}\n{self.ballot.summary()} (closed)", view=None)
                except discord.HTTPException:
                    print("Poll closed. The original message could not be updated.")

    class Client(discord.Client):
        async def setup_hook(self):
            self.tree = app_commands.CommandTree(self)

            @self.tree.command(name="poll", description="Start a yes/no poll", guild=guild)
            async def poll(interaction, question: str):
                await interaction.response.defer(thinking=True)
                if not question.strip() or len(question) > 150:
                    await interaction.edit_original_response(content="Use 1 to 150 characters.")
                    return
                view = Poll(discord.utils.escape_markdown(question.strip()))
                view.message = await interaction.edit_original_response(
                    content=f"{view.question}\n{view.ballot.summary()}", view=view)

            await self.tree.sync(guild=guild)

    return Client(intents=discord.Intents.none(), allowed_mentions=discord.AllowedMentions.none())


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true")
    if parser.parse_args().live:
        token, guild_id = os.getenv("DISCORD_TOKEN"), os.getenv("GUILD_ID", "")
        if not token or not guild_id.isdecimal():
            raise SystemExit("Set DISCORD_TOKEN and a numeric GUILD_ID.")
        make_client(int(guild_id)).run(token)
    else:
        ballot = Ballot()
        for user, choice in [("Ada", "Yes"), ("Lin", "No"), ("Ada", "No")]:
            print(user, choice, ballot.record(user, choice))
