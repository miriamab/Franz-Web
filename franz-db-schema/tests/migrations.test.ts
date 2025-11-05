import { exec } from 'child_process';
import { promisify } from 'util';
import { expect } from 'chai';

const execPromise = promisify(exec);

describe('Database Migrations', () => {
    before(async () => {
        // Setup the database connection and initialize the schema
        await execPromise('psql -U postgres -f schema/tables.sql');
    });

    it('should create tables correctly', async () => {
        const { stdout } = await execPromise('psql -U postgres -c "\\dt"');
        expect(stdout).to.include('account');
        expect(stdout).to.include('cart');
        expect(stdout).to.include('product');
        expect(stdout).to.include('order');
        expect(stdout).to.include('user');
    });

    it('should add constraints and indexes correctly', async () => {
        await execPromise('psql -U postgres -f migrations/002_add_constraints_indexes.sql');
        const { stdout } = await execPromise('psql -U postgres -c "\\di"');
        expect(stdout).to.include('idx_user_email');
        expect(stdout).to.include('fk_cart_user');
    });

    after(async () => {
        // Clean up the database after tests
        await execPromise('psql -U postgres -f schema/seeds.sql');
    });
});