# Decisions

Why this project is built the way it is, in the owner's own words. Each
`<!-- OWNER: ... -->` block is for you to replace with your answer.

## Money type

Chosen: `amount` is `Float` / `DOUBLE PRECISION`.

I store ammounts in NUMERIC type, because we need 2 single after point

## Primary keys and seed data

Chosen: `SERIAL` ids.

In first insert we didn't have autoincrement primare keys. I modified migration and added primary keys autoincrement and chenged ids in a seed file

## Balance and available

I don't understand what is parent transaction. I did calculation just for COMPLETED status.
balance is all COMPLETED transactions in account
available is all COMPLETED transactions minus all HOLD transactions for this account

## Monthly stats

timezone is utc+3
months cut from first to last day in current month. time zone not taken.
all amount in incoming transaction with status COMPLETED is income
all amount in outgoing transaction with status COMPLETED is expense
own-account transfers and transfers with different currence is blocked

## Mutations and concurrency

now we can overdrawing account. but if we need block overdrawing we can use
triggers in our database. database transactions save our data.

## Nested data in GraphQL

I used prisma methods for getting data.

    get users by name:

        await this.prisma.user.findMany({
            where: { name: { contains: name } },
        });

    get wallet by id

        const data = await this.prisma.user.findUnique({
            select: {
                id: true,
                name: true,
                accounts: {
                select: {
                    id: true,
                    userId: true,
                    currency: true,
                    outgoing: true,
                    incoming: true,
                },
                },
            },
            where: { id },
            });

    but need some pagination for transactions. may be next release)

## Database initialization

migration run in **migrate** service. two can't replicas start at the same time
because first replica master, second slave. Slave waiting for start master.

## Dockerfile

in final image our builded images. The have feew GB

## Template conventions

I reaed claude/skills file and kowed about best prctics in company.
I set numberScalarMode and feew rulues in project

## What I delegated

All in project I decided self. Somtimes use google. I didn't tell AI do something instead of me. used this manual https://docs.docker.com/compose/how-tos/startup-order/.
